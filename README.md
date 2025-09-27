# GrapeNotes: A Manifest-Powered App

This application allows wine enthusiasts to browse grape varieties and log their personal tasting notes.

## Core Features

- **User Authentication**: Sign up and log in to manage your notes.
- **Grape Variety Catalog**: Browse a public list of grape varieties.
- **Personal Tasting Notes**: Create, read, update, and delete your own tasting notes for any grape.
- **Admin Management**: An auto-generated admin panel at `/admin` allows for easy management of users and grape varieties.

## Tech Stack

- **Backend**: Manifest (YAML-based backend as a service)
- **Frontend**: React with Vite
- **Styling**: Tailwind CSS
- **SDK**: `@mnfst/sdk` for all backend communication

## Getting Started

### Prerequisites

- Node.js and npm
- A running Manifest backend instance

### Installation & Setup

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**
    Create a `.env.local` file in the root of the project and add your Manifest backend URL:
    ```
    VITE_BACKEND_URL=https://your-manifest-backend-url.com
    ```

4.  **Run the development server**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Accessing the Admin Panel

The Manifest backend automatically provides a full-featured admin panel.

- **URL**: `https://your-manifest-backend-url.com/admin`
- **Default Admin Login**: `admin@manifest.build` / `admin`
