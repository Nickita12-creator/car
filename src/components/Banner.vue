<template>
    <section class="banner-wrapper">
        <div class="container">
            <div class="banner-wrapp">
                <h1>
                    Could you be our
                    <span>next winner?</span>
                </h1>
                <button>Enter now</button>
            </div>
        </div>
    </section>
</template>

<style lang="scss">
.banner-wrapper {
    position: relative;
    padding-top: 95px;
    padding-bottom: 110px;
    background-image: url(@/assets/images/banner-car.png);
    background-repeat: no-repeat;
    background-position: right bottom 24px;
    &::after {
        content: '';
        position: absolute;
        background-image: url(@/assets/images/eclipse.svg);
        background-repeat: no-repeat;
        height: 100%;
        top: 0;
        width: 100%;
        right: 0;
        background-position: center right 95px;
        z-index: -1;
    }
    .banner-wrapp {   
            h1 {
                font-size: 50px;
                font-weight: 700;
                color: #343434;
                span {
                    display: block;
                    color: #FF2E63;
                }
            }
            button {
                border: none;
                outline: none;
                background-color: #346CD9;
                color: #ffffff;
                padding: 10px 20px;
                border-radius: 5px;
                margin-top: 58px;
            }
        }
}

@media screen and (max-width:1124px) {
    .banner-wrapper {
        background-size: 67%;
    }
}
@media screen and (max-width: 678px) {
    .banner-wrapper {
        padding-top: 80px;
        &::after {
            background-size: contain;
        }
        .banner-wrapp {
            h1 {
                font-size: 36px;
            }
        }
    }
}
</style>