# Auction CLI

A command-line tool for managing sample auction data in a local MongoDB database. It allows users to seed the database with sample auction items or delete existing auction data.

## Prerequisites

- [Node.js](https://nodejs.org/)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) installed and running locally.

## Installation

Clone the repository:

```bash
git clone https://github.com/Heihei03/mission-5-auction-cli
cd auction-cli
```

Install dependencies:

```bash
npm install
```

## Usage

All commands are run from the project directory.

### Seed the database

Insert the sample auction items into MongoDB:

```bash
node index.js seed
```

Existing auction items are deleted before the sample data is inserted, preventing duplicate entries when seeding multiple times.

### Delete auction data

Delete all documents from the `auctionItems` collection:

```bash
node index.js delete
```

## Database

The CLI connects to a local MongoDB instance using:

```text
mongodb://localhost:27017
```

It uses the `auction` database and the `auctionItems` collection. MongoDB creates these automatically when data is first inserted.

## Project Structure

```text
auction-cli/
├── commands/
│   ├── seed.js
│   └── deleteData.js
├── data/
│   └── sampleData.js
├── utils/
│   └── database.js
├── index.js
├── package.json
└── package-lock.json
```
