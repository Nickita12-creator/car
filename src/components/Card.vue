<script setup>
defineProps({
    imageName: {
        type: String
    },
    title: {
        type: String
    },
    oldPrice: {
        type: [Number, String]
    },
    newPrice: {
        type: [Number, String]
    },
    description: {
        type: String
    },
    isShowButton: {
        type: Boolean,
        default: true
    }
})
</script>

<template>
    <a class="card">
        <img
            v-if="$props.imageName"
            :src="`src/assets/images/${$props.imageName}`" 
            alt="img"
         >
        <div class="content">
            <p v-if="$props.title" class="title">
                {{ $props.title }}
            </p>
            <p class="price">
                <span  v-if="$props.newPrice">
                    ${{ $props.newPrice }}
                </span>
                <span v-if="$props.oldPrice">
                    ${{ $props.oldPrice }}
                </span>
            </p>
            <p v-if="$props.description" class="desk">
                {{ $props.description }}
            </p>
        </div>
        <button v-if="$props.isShowButton">
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11.3226 1L17 6M17 6L11.3226 11M17 6H1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </button>
    </a>
</template>

<style lang="scss">
.card {
    box-shadow: 0px 3px 15px 0px rgba(0,0,0,0.15);
    border-radius: 9px;
    overflow: hidden;
    position: relative;
    img {
        object-fit: cover;
        display: block;
        width: 100%;
        height: auto;
    }
    .content {
        padding: 20px 20px 11px;
        .price {
            padding: 5px 0 8px;
            span {
                &:first-child {
                    color: #FF2E63;
                    font-size: 30px;
                    font-weight: 700;                        
                }
                &:last-child {
                    color: #999999;
                    font-size: 20px;
                    font-weight: 500;
                    margin-left: 7px;
                }
            }
        }
    }
    button {
        position: absolute;
        border: none;
        outline: none;
        background-color: #346CD9;
        width: 40px;
        height: 40px;
        border-top-left-radius: 9px;
        right: 0;
        bottom: 0;
    }
}

@media screen and (max-width: 842px) {
    .card {
        flex: 45%;
    }
}
</style>