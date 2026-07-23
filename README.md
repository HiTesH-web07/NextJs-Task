# PeopleDeck

PeopleDeck is a simple HR dashboard built with **Next.js**. It includes a landing page and an employee management dashboard. Employee data is fetched from the **DummyJSON Users API**.

## Tech Stack

* Next.js 16
* React 19
* TypeScript
* Tailwind CSS

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

## Routes

* `/` - Landing page
* `/employees` - Dashboard
* `/employees/directory` - Employee directory
* `/employees/[id]` - Employee details

## Features

* Responsive landing page
* Employee dashboard with statistics
* Search and filter employees
* Grid and list view
* Employee details page
* Responsive layout

## Folder Structure

```text
src/
├── app/
├── components/
├── lib/
└── types/
```

## Notes

* Employee data comes from the DummyJSON API.
* Dashboard charts are built without any charting library.
* Search and filters are reflected in the URL.
* Images are loaded from DummyJSON.

## API

https://dummyjson.com/users
