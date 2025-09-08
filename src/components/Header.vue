<script setup lang="ts">
import { currentBreakpoint, isActiveBreackpoint } from '@/utils/breakpoint.js';
import { RouterLink, useRouter } from 'vue-router';
const router = useRouter();

</script>

<template>
    <header>
        <div class="container">
            <div class="header-wrapp">
                <div class="logo">
                    <span @click="router.push('/')">
                        <img src="@/assets/images/logo.svg" alt="logo">
                    </span>
                </div>
                <nav v-if="isActiveBreackpoint('lg')" class="menu">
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
                        <li>
                            <RouterLink to="/about">
                                teeest
                            </RouterLink>
                        </li>
                    </ul>
                </nav>
                <div class="btns">
                    <button class="login" @click="router.push('/test2')">Login</button>
                    <button class="register" @click="router.push('/about')">Register</button>
                </div>
            </div>
        </div>
    </header>
</template>

<style lang="scss">
header {
    .header-wrapp {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 30px;
        padding-bottom: 26px;
        .menu {
            ul {
                display: flex;
                justify-content: space-between;
                gap: 30px;
                li {
                    list-style: none;
                    a {
                        text-decoration: none;
                        color: #252A34;
                        font-weight: 500;
                        font-size: 14px;
                    }
                }
            }
        }
        .btns {
            .login {
                border: none;
                outline: none;
                background: transparent;
                color: #FF2E63;
                font-weight: 500;
                font-size: 16px;
            }
            .register {
                border: none;
                outline: none;
                background-color: #FF2E63;
                color: #ffffff;
                padding: 10px 23px;
                border-radius: 5px;
                margin-left: 30px;
            }
        }
    }
}
</style>