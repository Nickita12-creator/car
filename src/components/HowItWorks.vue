<template>
    <section class="howitwork-wrapper">
        <div class="container">
            <div class="howitwork-wrapp">
                <h2 class="h2">
                    How it works
                </h2>
                <div class="trade-list">
                    <div class="trade-item">
                        <img src="@/assets/images/touchscreen1.png" alt="">
                        <p>
                            Choose a competition and how many entries you would like
                        </p>
                    </div>
                    <div class="trade-item">
                        <img src="@/assets/images/online-payment2.png" alt="">
                        <p>
                            Answer the qualifying question <strong>(be sure to answer correctly!)</strong> and complete payment
                        </p>
                    </div> 
                    <div class="trade-item">
                        <img src="@/assets/images/movie-tickets3.png" alt="">
                        <p>
                            Tickets for all correct answers are entered into the draw, streamed LIVE on Facebook using Google’s random number generator
                        </p>
                    </div> 
                    <div class="trade-item">
                        <img src="@/assets/images/winner4.png" alt="">
                        <p>
                            If you win, we may try to contact you whilst live on Facebook, so be prepared!
                        </p>
                    </div>                            
                </div>
            </div>
        </div>
    </section>
</template>

<style lang="scss">
.howitwork-wrapper {
    padding-top: 100px;
    padding-bottom: 100px;
    h2 {
        text-align: center;
    }
    .trade-list {
        margin-top: 60px;
        display: flex;
        justify-content: space-between;
        gap: 56px;
        .trade-item {
            position: relative;
            display: flex;
            gap: 30px;
            flex-direction: column;
            align-items: center;
            flex: 1;
            text-align: center;
            color: #343434;
            &:not(:first-child) {
               &::after {
                    content: '';
                    position: absolute;
                    background-image: url(@/assets/images/arrow.png);
                    background-repeat: no-repeat;
                    background-size: cover;
                    width: 32px;
                    height: 20px;
                    top: 22px;
                    left: -44px;
                }
            }
            img {
                max-width: 64px;
            }
        }
    }
}

@media screen and (max-width: 678px) {
    .howitwork-wrapper {
        .trade-list {
            flex-wrap: wrap;
            .trade-item {
                flex: 42%;
                &:not(:first-child) {
                    &::after {
                        content: none;
                    }
                }
            }
        }
    }
}
</style>