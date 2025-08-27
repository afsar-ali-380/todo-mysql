
📌 Project Setup – Node.js + Express + MySQL (Sequelize)

🎯 Goal
CommonJS project (no "type": "module").
All Sequelize-related files inside src/db/….
Use .env for secrets (dev / test / prod).
Understand config, Sequelize instance, migrations, models, seeders, and how they connect to the app.

# 1. Install dependencies
npm install sequelize mysql2
npm install --save-dev sequelize-cli dotenv

sequelize → ORM used at runtime.
mysql2 → MySQL driver.
sequelize-cli → generates & runs migrations/seeders/models.

dotenv → loads secrets from .env.


# 2. Configure Sequelize CLI
Create a .sequelizerc file (CLI-only).
👉 This tells Sequelize CLI to use src/db/ instead of cluttering the root.


# 3. Setup project folders
mkdir -p src/db/{config,models,migrations,seeders}


# 4. Initialize Sequelize
npx sequelize-cli init

This creates (inside src/db/ because of .sequelizerc):
migrations/
models/
seeders/
config/ (but we’ll fix it below).


# 5. Configurations
# 5.1. Replace config.json
The CLI generates config/config.json (hard-coded ❌).
Delete it and create config/config.js → use .env variables.
This config is only for CLI commands (db:create, db:migrate, etc.).

# 5.2. Understanding models/index.js
This is the Sequelize entry point at runtime.
Picks config based on NODE_ENV.
Creates a Sequelize instance + connection pool.
Auto-imports all models.
Exports { sequelize, Sequelize, ...models }.

👉 Your Express app imports from here, not directly from config.js.

# Key takeaway
CLI tools → read src/db/config/config.js.
Runtime app → uses src/db/models/index.js (which itself depends on config).
.env → keeps secrets safe across dev, test, and prod.


# npx sequelize-cli db:create
What db:create does:
It asks Sequelize CLI to create an empty database in MySQL using the credentials in your config.js/.env.
→ Creates todo_dev if it doesn’t exist.

✅ If you’ve already created the database manually in MySQL (CREATE DATABASE todo_dev;), you don’t need to run db:create.
❌ If the database does not exist yet, then migrations will fail (because they try to create tables inside a DB that doesn’t exist).

👉 Rule of thumb:
Run db:create once per environment (dev/test/prod). After that, you can skip it and just run migrations.


# npx sequelize-cli model:generate
This is an important distinction:

> npx sequelize-cli model:generate
→ generates both:
A migration file (to create/update the DB table).
A model file (JS class that maps to that table).

Example:
> npx sequelize-cli model:generate --name Todo --attributes title:string,completed:boolean

Creates:
src/db/models/todo.js → JS representation (your code uses this).
src/db/migrations/xxxx-create-todo.js → migration that will create the Todos table → DB.

> npx sequelize-cli migration:generate
→ generates only a migration file.
You use this when you want to change schema later (e.g., add a new column).

👉 Answer:
If you’re starting fresh → use model:generate (so you get both model + migration).
If you only need to alter schema later → use migration:generate.
A migration alone does not create a model for runtime use.


# When and how to define relationships (associations)?
Sequelize supports associations (hasOne, hasMany, belongsTo, belongsToMany).

🔹 When can we define them?
✅ You can define associations later (after models and tables already exist).
✅ You don’t need to set associations during the first migration.
✅ Associations live in the model files, not in migrations.

🔹 How does it work?
Migration → defines schema (columns, constraints, foreign keys).
Model file → defines ORM associations (so Sequelize knows how models connect in code).

Example:
// user.js
User.hasMany(Todo, { foreignKey: "userId" });

// todo.js
Todo.belongsTo(User, { foreignKey: "userId" });

👉 If you add a relation after initial setup:
Generate a migration to add the foreign key column:

> npx sequelize-cli migration:generate --name add-userId-to-todos

Update the model files to declare associations.

👉 That way, Sequelize knows both:
DB-level schema (through migration).
JS-level associations (through models).

Model vs Migration
model:generate → creates both model & migration (best for new tables).
migration:generate → creates only migration (best for schema changes).

Associations
Declared in models, not migrations.
You can add them later by:
Writing a migration (to add foreign key columns).
Updating model files (to declare hasMany, belongsTo, etc.).

👉 Professional workflow:
Start with model:generate (table + model).
Run db:migrate (apply schema).
Later, add migrations for schema changes.
Add associations in models whenever needed (and ensure migrations handle foreign keys).

. model:generate

This specific subcommand generates a new model AND a migration file together.

Why? Because Sequelize follows the principle:

Model → how your code sees the table.

Migration → how your database schema is created.

So model:generate always creates both files.

👉 If you wanted only a migration, you’d use migration:generate.

Here are some commonly used ones (mapped from Sequelize → MySQL):

Sequelize type	MySQL equivalent	Example usage
string	VARCHAR(255)	title:string
text	TEXT	description:text
integer	INT	age:integer
float	FLOAT	price:float
decimal	DECIMAL	amount:decimal
boolean	TINYINT(1)	isActive:boolean
date	DATETIME	createdAt:date
dateonly	DATE	birthdate:dateonly
uuid	CHAR(36)	id:uuid

1. Difference between string and text

Yes, this is mainly about size (how much data can be stored).

STRING in Sequelize → maps to VARCHAR in MySQL.

Default: VARCHAR(255) (max 255 characters).

You can customize length:

Sequelize.STRING(100)   // VARCHAR(100)


Best for things like names, titles, emails, usernames (short values).

TEXT in Sequelize → maps to TEXT in MySQL.

Can store much larger content (65,535 characters for TEXT).

Useful for long-form data like article content, comments, descriptions.

Unlike VARCHAR, MySQL does not allow a default value on TEXT fields.

👉 Example use cases:

title: string (short, < 255 chars).

description: text (long content).

2. Constraints — should we define them in model:generate command?

The model:generate command is basic:

It only sets field name and type (title:string, completed:boolean).

It does not allow constraints (like NOT NULL, UNIQUE, DEFAULT).

If you want constraints, you define them later in the migration file (after it’s generated).

Best practice:

Use model:generate only for basic scaffolding.

Edit the migration file to add real-world constraints.

1. Migration file vs Model file — what are they?
Migration file

A migration is like a history log of DB changes.

It’s responsible for creating / altering tables (schema-level changes).

Sequelize CLI generates it in /migrations.

Inside, you’ll see methods:

up: what happens when applying the migration (e.g., create table, add column).

down: rollback (e.g., drop table, remove column).

👉 Example migrations/20230823120000-create-user.js:

📌 Purpose: Ensures DB schema can be created/rolled back in a predictable way.
Think of migrations like Git commits for your DB.

Model file

A model represents your table in JS code.

It defines fields, relations, and behavior.

Sequelize loads models at runtime and maps them to tables.

Lives in /models.

👉 Example models/user.js:
📌 Purpose: Defines how Sequelize (JS) interacts with the DB table.

4. Final Summary (best practice)

Migration file → Always defines the table & columns in snake_case.

Model file → Defines structure & behavior, use underscored: true so DB stays snake_case.

created_at / updated_at → Sequelize will handle automatically if timestamps: true.

Migrations = schema history, Models = ORM runtime layer.

# Where to define constraints and associations?
1. Constraints

Constraints belong to the database schema, so they must be defined in the migration file.

Examples: allowNull, unique, defaultValue, foreignKey, etc.

These are things your DB enforces (not just Sequelize in memory).

👉 Example (migration file — migrations/20230823130000-create-users.js):

📌 Why here? → If you don’t define it in migration, your DB won’t enforce it (e.g., duplicates will be allowed even if you set unique: true only in the model).

2. Associations (Relations between tables)

The foreign key constraint belongs in the migration file.

The association logic (hasOne, hasMany, belongsTo, belongsToMany) belongs in the model file.

👉 Example:
We want:

A User has many Todos.

Each Todo belongs to one User.

Migration (migrations/create-todos.js)
📌 Why here? → The model file is runtime logic in JS. Sequelize needs to know how to fetch related records when you call User.findAll({ include: Todo }).

Constraints (unique, not null, defaults, foreign key, onDelete, onUpdate) → ✅ In migration file (DB layer).

Associations (hasOne, hasMany, belongsTo, belongsToMany) → ✅ In model file (ORM runtime layer).

Both migration + model must be in sync. If migration defines user_id as FK, the model should also define foreignKey: 'user_id'.


# Before running db:migrate
You can (and should) edit the migration file:
> Add constraints (allowNull, defaultValue, unique, etc.).
> Add/remove/rename fields.
> Define foreign keys if needed.

You may also edit the model file:
> Keep fields consistent with migration.
> Add associations (hasMany, belongsTo, etc.).

At this stage, nothing has touched the database yet—you’re just preparing the schema.

# Run migration, npx sequelize-cli db:migrate
This applies the migration to the database (creates the actual table).
From now on, that table exists in DB.

# If you need changes later
❌ Do not edit an old migration (because migrations are meant to be history logs).
✅ Instead, generate a new migration:

> npx sequelize-cli migration:generate --name add-dueDate-to-todos

👉 Edit that migration → db:migrate again → DB updates safely.

👉 Best practice:
Before first db:migrate → edit migration & model as much as you like.
After migration applied → never edit the old migration, always create a new one.

# Industry-recommended split
1. Model (JS world, ORM runtime):
User (PascalCase, singular) (class names in JS/TS)
Todo
UserProfile
✅ Matches JS/OO convention.

2. Table (DB world, migrations):
users (snake_case, plural)
todos
user_profiles
✅ Matches DB convention, avoids case problems, easier to query manually.

3. Columns (DB):
created_at, updated_at, user_id
✅ snake_case, lowercase.
✅ So the professional rule is:


# Run Migrations
> npx sequelize-cli db:migrate

This will create tables in your database.
This will apply both create-users and create-todos migrations.
Check DB → you should see users and todos tables.

# (Optional) Rollback
If you ever need to undo:

> npx sequelize-cli db:migrate:undo

Or undo all:

> npx sequelize-cli db:migrate:undo:all


# 🌱 What Are Seeders in Sequelize?
Seeders are scripts that insert initial (or test) data into your database.
Example: Create an admin user when you first spin up the project.

> Workflow for Seeders

1. Generate Seeder File

> npx sequelize-cli seed:generate --name demo-users

This creates a file inside /seeders like:
seeders/
   20250825072030-demo-users.js

2. Edit Seeder File
The file will have up (apply seeder) and down (revert seeder).

3. ⚡ Run Seeder
Apply all seeders:
> npx sequelize-cli db:seed:all

Revert last seeder:
> npx sequelize-cli db:seed:undo

Revert all:
> npx sequelize-cli db:seed:undo:all

