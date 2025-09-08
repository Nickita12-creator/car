<template>
    <Banner></Banner>
    <Latest :cardsList="cardsListCompetitions" ></Latest>
    <HowItWorks></HowItWorks>
    <Info></Info>
    <Latest title="Latest Winners" :cardsList="cardsListWinners"></Latest>
</template>
  
<script setup>
import Banner from '@/components/Banner.vue';
import Latest from '@/components/Latest.vue';
import HowItWorks from '@/components/HowItWorks.vue';
import Info from '@/components/Info.vue';

const cardsListCompetitions = [
    {
        imageName: 'audi.png',
        title: '2020 Audi S5 Coupe',
        oldPrice: '19.99',
        newPrice: '54.68',
        description: '5878 tickets remaining',
        isShowBtn: true
    },
    {
        imageName: 'ford.png',
        title: '2016 Ford Mustang GT',
        oldPrice: '7.99',
        newPrice: '9.68',
        description: '3290 tickets remaining',
        isShowBtn: true
    },
    {
        imageName: 'bugatti.png',
        title: '2020 Bugatti Chiron',
        oldPrice: 0.99,
        newPrice: 1.39,
        description: '4014 tickets remaining',
        isShowBtn: true
    },
    {
        imageName: 'porsche.png',
        title: '2019 Porsche 911 Carrera',
        oldPrice: '1.99',
        newPrice: '2.99',
        description: '484 tickets remaining',
        isShowBtn: true
    },
]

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
  