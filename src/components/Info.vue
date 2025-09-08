<template>
    <section class="info-wrapper">
        <div class="left">
            <p>
                "Unbelievable this is a dream come true, no way would I ever think I would own a car like this. What great blokes. Thank you very much! 5 star from me!!!"
            </p>
            <p>
                Danny Churchman
            </p>
        </div>
        <div class="right">
            <img src="@/assets/images/right.block.png" alt="">
        </div>
    </section>
</template>

<style lang="scss">
.info-wrapper {
    display: flex;
    justify-content: space-between;
    background-color: rgba(52,108,217,0.12);
    margin-bottom: 100px;
    .left {
        display: flex;
        align-items: center;
        text-align: center;
        flex-direction: column;
        gap: 30px;
        justify-content: center;
        margin: 0 auto;
        flex: 1;
        p {
            &:first-child {
                font-weight: 500;
                font-size: 20px;
                line-height: 30px;
                width: 90%;
                max-width: 430px;
                color: #343434;
            }
            &:last-child {
                text-transform: uppercase;
                color: #343434;
            }
        }
    }
    .right {
        flex: 1;
        img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
    }
}

@media screen and (max-width: 842px) {
    .info-wrapper {
        .left {
            p {
                &:first-child {
                    font-size: 15px;
                    line-height: 27px;
                }
            }
        }
    }
}

@media screen and (max-width: 678px) {
    .info-wrapper {
        flex-direction: column-reverse;
        .left {
            padding: 20px 0;
        }
    }
}
</style>