<script setup>
import Card from '@/components/card.vue';
defineProps({
    title: {
        type: String,
        default: 'Latest Competitions'
    },
    cardsList: {
        type: Array
    }
})

</script>

<template>
    <section class="latest-wrapper competitions">
        <div class="container">
            <div class="latest-wrapp">
                <h2 class="h2">
                    {{ $props.title }}
                </h2>
                <div class="cards">
                    <Card
                        v-for="item in $props.cardsList"
                        :key="item.title"
                        :imageName="item.imageName"
                        :title="item.title"
                        :oldPrice="item.oldPrice"
                        :newPrice="item.newPrice"
                        :description="item.description"
                        :isShowButton="item.isShowBtn"
                    />
                </div>
            </div>
        </div>
    </section>
</template>

<style lang="scss">
.latest-wrapper {
    .cards {
        display: flex;
        justify-content: space-between;
        margin-top: 40px;
        gap: 30px;
    }
}

@media screen and (max-width: 842px) {
    .latest-wrapper {
        .cards {
            flex-wrap: wrap;
            gap: 20px;
        }
    }
}
</style>