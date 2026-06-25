import { ProjectPage } from "../ui/ProjectPage.js";

const app = document.getElementById("app");

app.innerHTML = `

<div class="layout">

    <aside class="sidebar">

        <div class="logo">

            <h1>BDS</h1>

            <p>Bridge Design Studio</p>

        </div>

        <nav>

            <button class="nav-btn active">

                Project

            </button>

            <button class="nav-btn">

                Geometry

            </button>

            <button class="nav-btn">

                Materials

            </button>

            <button class="nav-btn">

                Soil

            </button>

            <button class="nav-btn">

                Loads

            </button>

            <button class="nav-btn">

                Analysis

            </button>

        </nav>

    </aside>

    <main class="main">

        <header class="toolbar">

            <h2>Bridge Design Studio</h2>

        </header>

        <section id="page">

        </section>

        <footer class="statusbar">

            Ready

        </footer>

    </main>

</div>

`;

document.getElementById("page").innerHTML = ProjectPage();