<template>  
    <footer>
        <div class="container">
            <div class="footer-wrapp">
                <a class="logo" href="#">
                    <img src="@/assets/images/logooauto.png" alt="logo">
                </a>
                <ul>
                    <li>
                        <a href="#">
                            Latest Competitions
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            Entry Lists
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            Live Draws
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            Winners
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            Gift Cards
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            How it Works
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    </footer>
</template>

<style lang="scss">
footer {
    margin-top: 100px;
    background-color: #346CD9;
    padding: 16px 0;
    .footer-wrapp {
        display: flex;
        justify-content: space-between;
        align-items: center;
        ul {
            list-style: none;
            gap: 29px;
            display: flex;
            a {
                text-decoration: none;
                font-size: 14px;
                font-weight: 500;
                color: #FFFFFF;
            }
        }
    }
}

@media screen and (max-width: 842px) {
    .footer-wrapp {
        flex-direction: column;
        gap: 20px;
    }
}

@media screen and (max-width: 678px) {
    .footer-wrapp {
        ul {
            flex-direction: column;
            align-items: center;
            gap: 15px;
        }
    }
}
</style>