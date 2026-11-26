# Halavet Gida Purchase Order Management Page 📦

A full-stack purchase order management system built with Spring Boot and Angular for Halavet Gıda. This project follows clean code and layered architecture principles, showcasing a generic service layer shared across five entities, MapStruct-based DTO mapping, Flyway-managed schema migrations, a global exception-handling layer, and a zoneless, signal-driven Angular frontend.

## Preview

This repository features a complete backend and frontend for managing five core entities:

- **Supplier**: Manage suppliers (name, email, phone) who provide products.
- **Customer**: Manage customer records (name, email, phone).
- **Product**: Manage products (name, category, unit type, price), each backed by a dedicated stock record.
- **Stock**: Track current quantity and minimum threshold per product, in a one-to-one relationship with Product.
- **Purchase Order**: Create orders tying together a supplier, a customer, and a product, with quantity, unit price, payment method, and status — automatically adjusting the linked product's stock.
- **Dashboard**: An Angular page summarizing total/pending orders, critical stock alerts, and supplier/customer counts, with Chart.js pie charts for supplier and payment-method distribution plus a recent-orders table.

## Features

- **Generic Layered Architecture**: All five entities share a single generic service contract (`IBaseService<ID, E, D>` implemented by `AbstractBaseService<ID, E, D>`) on top of Spring Data JPA repositories, and a matching generic controller contract (`IBaseController<ID, D>` implemented by `AbstractBaseController<ID, E, D>`). Entities implement a common `ICommon<E, ID>` interface so the generic layer can operate on any of them without duplicating CRUD logic.
- **MapStruct DTO Mapping**: Every entity has a dedicated `@Mapper(componentModel = "spring")` interface (extending a shared `IEntityMapper<E, D>`) converting between DTOs and JPA entities, keeping the API contract decoupled from the persistence layer. Update mappings explicitly `@Mapping(ignore = true)` identity and relational fields to avoid unintended overwrites.
- **One-to-One Product–Stock Relationship with Cascading Rules**: A product cannot exist without stock and vice versa — creating a product also creates its stock record in the same transaction, and deleting either side cascades to the other. If a product is still referenced by a purchase order, the database's `DataIntegrityViolationException` is caught and translated into a meaningful `409 Conflict` response instead of a raw `500`.
- **N+1-Safe Listing Queries**: Both `ProductRepository` and `StockRepository` expose `JOIN FETCH` queries (`findAllWithStock`, `findStockWithProducts`) so that listing products or stock never triggers per-row lazy-loading queries, while still keeping the `@OneToOne` association lazy everywhere else.
- **Flyway-Managed Schema**: Versioned SQL migrations (`V1`–`V6`) track every schema change from the initial supplier table through adding price to products, validated against JPA entities at startup (`ddl-auto=validate`).
- **Global Exception Handling**: A single `@RestControllerAdvice` (`GlobalExceptionHandler`) centralizes error responses for not-found resources, invalid input, insufficient stock, data-integrity conflicts, type-mismatched path variables, and bean-validation failures — every error returns a consistent `ErrorResponse` shape (timestamp, status, message, path).
- **Bean Validation on DTOs**: Request DTOs use `jakarta.validation` annotations (`@NotBlank`, `@PositiveOrZero`, etc.), enforced via `@Valid` on controller methods, so malformed requests are rejected before reaching the service layer.
- **Aggregated Dashboard Statistics**: Dedicated JPQL constructor-expression queries (`SELECT new ...DTO(...) ... GROUP BY ...`) compute order counts per supplier and per payment method directly in the database, avoiding manual aggregation in Java.
- **Zoneless Angular Frontend**: Built with Angular standalone components and Signals — no `zone.js`. View state (dashboard KPIs, chart data, table rows) is held in `signal()` and updated via `.set()`, so change detection stays correct even when the app is navigated to directly rather than refreshed.
- **Modal-Based CRUD UI**: Every management page (Purchase Orders, Suppliers, Customers, Products, Stocks) follows the same pattern — a Material table with sorting/pagination, an add/edit dialog, and a shared confirmation dialog, all built on one global SCSS design system (corporate color palette, consistent form/dialog/snackbar styling).
- **Guided Order Creation**: The purchase-order form auto-fills the unit price from the selected product (read-only) and validates that the requested quantity does not exceed the product's currently available stock.

## System Architecture

```mermaid
flowchart LR
    UI[Angular SPA<br/>standalone + Signals, zoneless] -->|REST / JSON| C[Controllers<br/>AbstractBaseController]
    C -->|DTO + @Valid| S[Services<br/>AbstractBaseService]
    S -->|MapStruct| M[Mappers<br/>DTO ⇄ Entity]
    S --> R[Spring Data JPA<br/>repositories]
    R --> DB[(PostgreSQL)]
    F[Flyway V1–V6] -->|migrations at startup| DB
    C -.errors.-> X[GlobalExceptionHandler<br/>one ErrorResponse shape]
```

### Generic layer: one implementation, five entities

```mermaid
classDiagram
    class ICommon~E, ID~ { <<interface>> }
    class IBaseService~ID, E, D~ { <<interface>> }
    class AbstractBaseService~ID, E, D~ {
        +getAllRecords() List~D~
        +getRecordById(ID) D
        +createRecord(D) D
        +updateRecord(ID, D) D
        +deleteRecord(ID)
    }
    class IBaseController~ID, D~ { <<interface>> }
    class AbstractBaseController~ID, E, D~
    IBaseService <|.. AbstractBaseService
    IBaseController <|.. AbstractBaseController
    AbstractBaseController --> IBaseService : delegates to
    AbstractBaseService <|-- SupplierService
    AbstractBaseService <|-- CustomerService
    AbstractBaseService <|-- ProductService
    AbstractBaseService <|-- StockService
    AbstractBaseService <|-- PurchaseOrderService
```

CRUD behaviour is written once. Each concrete service only overrides what is special about its entity: for example, `PurchaseOrderService` adjusts stock and `ProductService` creates the matching stock record. Adding a sixth entity means writing the entity, DTO, mapper and a small subclass, with no copy-pasted CRUD code.

### Data model

```mermaid
erDiagram
    SUPPLIER ||--o{ PURCHASE_ORDER : supplies
    CUSTOMER ||--o{ PURCHASE_ORDER : places
    PRODUCT ||--o{ PURCHASE_ORDER : "ordered in"
    PRODUCT ||--|| STOCK : "has exactly one"
```

Business rules live in the database as well as in code: foreign keys on every order relation, `CHECK` constraints on payment method (`CASH`, `CREDIT_CARD`) and order status (`PENDING`, `APPROVED`, `DELIVERED`, `CANCELLED`), and `ddl-auto=validate` so the application refuses to start if the JPA model and the migrated schema drift apart.

### Request lifecycle: creating a purchase order

1. The Angular form pre-fills the unit price from the chosen product and checks quantity against available stock.
2. The controller validates the DTO (`@Valid`) and passes it to `PurchaseOrderService`.
3. In **one transaction**, the service checks stock, throws `InsufficientStockException` if it is too low, decreases the product's stock and saves the order. Updates and deletes restore or re-adjust the stock in the same way, so stock and orders can never get out of sync.
4. Any failure is turned into a clear HTTP response by `GlobalExceptionHandler` (for example `409 Conflict` when a product is still referenced by an order).

### Scaling considerations

The system was built for a single company's internal use. If usage grew, these are the next steps:

| Growth scenario | Risk | Planned approach |
|---|---|---|
| Several users ordering the same product at the same time | Two transactions read the same stock value and oversell | Add optimistic locking (`@Version` on `Stock`) or a conditional `UPDATE ... WHERE current_quantity >= ?` |
| Thousands of orders | List endpoints return everything | Server-side pagination and filtering (`Pageable`) |
| Dashboard on every page load | Repeated aggregate queries | Cache dashboard statistics for a short time, or keep them in a summary table |
| Multiple backend instances | None in the API itself | The API holds no session state, so it can run behind a load balancer |

## Built With

- **Spring Boot** — Core framework for building the REST API.
- **Spring Data JPA / Hibernate** — ORM layer for database interactions, with schema drift caught via `ddl-auto=validate`.
- **PostgreSQL** — Relational database for persistent storage.
- **Flyway** — Versioned database migrations.
- **MapStruct** — Compile-time DTO ↔ Entity mapping.
- **Lombok** — Reduces boilerplate code (`@Getter`, `@Setter`, `@NoArgsConstructor`, etc.).
- **Jakarta Bean Validation** — Declarative request validation on DTOs.
- **Angular** — Standalone components, zoneless change detection, Signals.
- **Angular Material** — Tables, dialogs, form fields, snackbars, sidenav.
- **Chart.js / ng2-charts** — Dashboard pie charts visualizing order distribution.

## API Endpoints

### Purchase Orders

| Method | URL                                              | Description                           |
| ------ | ------------------------------------------------ | ------------------------------------- |
| GET    | `/api/purchase-orders`                         | List all purchase orders              |
| GET    | `/api/purchase-orders/{id}`                    | Get purchase order by ID              |
| POST   | `/api/purchase-orders`                         | Create new purchase order             |
| PUT    | `/api/purchase-orders/{id}`                    | Update purchase order                 |
| DELETE | `/api/purchase-orders/{id}`                    | Delete purchase order                 |
| GET    | `/api/purchase-orders/stats/by-supplier`       | Order count grouped by supplier       |
| GET    | `/api/purchase-orders/stats/by-payment-method` | Order count grouped by payment method |

### Suppliers

| Method | URL                     | Description         |
| ------ | ----------------------- | ------------------- |
| GET    | `/api/suppliers`      | List all suppliers  |
| GET    | `/api/suppliers/{id}` | Get supplier by ID  |
| POST   | `/api/suppliers`      | Create new supplier |
| PUT    | `/api/suppliers/{id}` | Update supplier     |
| DELETE | `/api/suppliers/{id}` | Delete supplier     |

### Customers

| Method | URL                     | Description         |
| ------ | ----------------------- | ------------------- |
| GET    | `/api/customers`      | List all customers  |
| GET    | `/api/customers/{id}` | Get customer by ID  |
| POST   | `/api/customers`      | Create new customer |
| PUT    | `/api/customers/{id}` | Update customer     |
| DELETE | `/api/customers/{id}` | Delete customer     |

### Products

| Method | URL                    | Description                                        |
| ------ | ---------------------- | -------------------------------------------------- |
| GET    | `/api/products`      | List all products (with stock)                     |
| GET    | `/api/products/{id}` | Get product by ID                                  |
| POST   | `/api/products`      | Create new product (also creates its stock record) |
| PUT    | `/api/products/{id}` | Update product                                     |
| DELETE | `/api/products/{id}` | Delete product (cascades to its stock)             |

### Stocks

| Method | URL                  | Description                                   |
| ------ | -------------------- | --------------------------------------------- |
| GET    | `/api/stocks`      | List all stock records (with product)         |
| GET    | `/api/stocks/{id}` | Get stock by ID                               |
| POST   | `/api/stocks`      | Create new stock record for a product         |
| PUT    | `/api/stocks/{id}` | Update stock record                           |
| DELETE | `/api/stocks/{id}` | Delete stock record (cascades to its product) |

## How to Run

### Backend

Clone this repository:

```
git clone <your-repo-url>
```

Navigate to the backend folder:

```
cd purchase-order-page/backend
```

Configure the database — open `src/main/resources/application.properties` and update:

```
spring.datasource.url=jdbc:postgresql://localhost:5432/purchase_order_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

Create the database in PostgreSQL:

```sql
CREATE DATABASE purchase_order_db;
```

Run the application (Flyway migrations apply automatically on startup):

```
./mvnw spring-boot:run
```

The API will be available at `http://localhost:8080`.

### Frontend

Navigate to the frontend folder:

```
cd purchase-order-page/frontend
```

Install dependencies:

```
npm install
```

Start the dev server:

```
npm start
```

The app will be available at `http://localhost:4200`.

## Project Structure Highlights

**Backend** (`backend/src/main/java/.../purchase_order_page/`):

- `entity/` — JPA entities, all implementing `ICommon<E, ID>`.
- `dto/` — DTOs per entity, annotated with Jakarta Bean Validation constraints.
- `mapper/` — MapStruct interfaces converting DTOs ↔ entities, sharing a common `IEntityMapper<E, D>` contract.
- `repository/` — Spring Data repositories, including `JOIN FETCH` queries and JPQL constructor-expression aggregations.
- `service/` — `IBaseService<ID, E, D>` / `AbstractBaseService<ID, E, D>` generic CRUD, extended per entity where extra behavior is needed (e.g. Product↔Stock cascading, order-driven stock adjustments, dashboard statistics).
- `controller/` — `IBaseController<ID, D>` / `AbstractBaseController<ID, E, D>` generic REST wiring, extended per entity for endpoint-specific additions (e.g. dashboard stats endpoints).
- `exception/` — Custom exceptions (`ResourceNotFoundException`, `InsufficientStockException`) and the centralized `GlobalExceptionHandler`.
- `config/` — Cross-cutting web configuration (CORS).
- `resources/db/migration/` — Flyway SQL migrations.

**Frontend** (`frontend/src/app/`):

- `core/services/` — one Angular service per backend resource (`HttpClient` wrappers), all built on a shared `base-api.service.ts`.
- `core/models/` — TypeScript interfaces mirroring backend DTOs, plus shared enum/label maps.
- `features/` — one folder per screen (purchase-order-list, supplier-list, customer-list, product-list, stock-list, dashboard, login), each following the same table + modal-dialog CRUD pattern.
- `shared/` — reusable UI building blocks used across features: the nav bar/sidenav shell, the confirmation dialog, and the snackbar notification component/service.

## Requirements Checklist

- ✅ RESTful API design with proper HTTP methods and status codes (`201 Created`, `204 No Content`, `409 Conflict`, etc.).
- ✅ Generic, reusable service and controller layers shared across five entities.
- ✅ One-to-one relational modeling (Product ↔ Stock) with consistent, bidirectional cascading rules.
- ✅ Versioned database migrations via Flyway, validated against the JPA model at startup.
- ✅ DTO pattern with MapStruct to decouple the API and database layers.
- ✅ Centralized, consistent exception handling across the whole API.
- ✅ Declarative request validation via Jakarta Bean Validation.
- ✅ Zoneless, signal-driven Angular frontend with a consistent modal CRUD UX and a shared design system.
