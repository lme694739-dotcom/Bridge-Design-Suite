/**
 * ==========================================================
 * Bridge Design Suite
 * Version 0.1.0
 * Application Entry Point
 * ==========================================================
 */

function createLayout() {

    const app = document.getElementById("app");

    app.innerHTML = `
        <div class="layout">

            <aside class="sidebar">

                <div class="logo">
                    <h1>BDS</h1>
                    <p>Bridge Design Suite</p>
                </div>

                <nav>

                    <button class="nav-btn active"
                        data-page="dashboard">
                        Dashboard
                    </button>

                    <button class="nav-btn"
                        data-page="geometry">
                        Geometry
                    </button>

                    <button class="nav-btn"
                        data-page="soil">
                        Soil
                    </button>

                    <button class="nav-btn"
                        data-page="loads">
                        Loads
                    </button>

                    <button class="nav-btn"
                        data-page="analysis">
                        Analysis
                    </button>

                    <button class="nav-btn"
                        data-page="report">
                        Report
                    </button>

                    <button class="nav-btn"
                        data-page="settings">
                        Settings
                    </button>

                </nav>

            </aside>

            <main class="main">

                <header class="toolbar">

                    <h2>Bridge Design Suite</h2>

                    <span class="version">
                        Version 0.1.0
                    </span>

                </header>

                <section id="page">

                </section>

                <footer class="statusbar">

                    Ready

                </footer>

            </main>

        </div>
    `;

}

function showDashboard() {

    const page = document.getElementById("page");

    page.innerHTML = `

        <h1>Dashboard</h1>

        <div class="card">

            <h3>Welcome</h3>

            <p>

            Welcome to Bridge Design Suite.

            This software will be used to design
            gravity bridge abutments.

            </p>

        </div>

    `;

}

function registerNavigation(){

    document
    .querySelectorAll(".nav-btn")
    .forEach(button=>{

        button.onclick=()=>{

            document
            .querySelectorAll(".nav-btn")
            .forEach(b=>b.classList.remove("active"));

            button.classList.add("active");

            const page=button.dataset.page;

            switch(page){

                case "dashboard":

                    showDashboard();

                    break;

                default:

                    document
                    .getElementById("page")
                    .innerHTML=`

                        <h1>${page}</h1>

                        <div class="card">

                        Module under construction.

                        </div>

                    `;

            }

        };

    });

}

function start(){

    createLayout();

    registerNavigation();

    showDashboard();

}

start();