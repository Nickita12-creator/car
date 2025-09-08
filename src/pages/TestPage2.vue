<template>
   <Latest title="Latest Winners" :cardsList="cardsListWinners"></Latest>
</template>
  
<script setup>
import Latest from '@/components/Latest.vue';
const cardsListWinners = [
    {
        imageName: 'Rectangle1.png',
        title: 'Ferrari 458',
        description: '12 November 2020',
        isShowBtn: false
    },
    {
        imageName: 'Rectangle2.png',
        title: 'Aquila Gullwing',
        description: '9 November 2020',
        isShowBtn: false
    },
    {
        imageName: 'Rectangle3.png',
        title: '2020 Audi S5 Coupe',
        description: '5 November 2020',
        isShowBtn: false
    },
    {
        imageName: 'Rectangle4.png',
        title: 'Ferrari Purosangue SUV',
        description: '25 September 2020',
        isShowBtn: false
    }
]
</script>
  