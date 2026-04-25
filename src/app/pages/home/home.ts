import { Component } from '@angular/core';

type stats = {
  quantity: string
  title: string
  info: string
}

type video = {
  img: string
  title: string
  date: string
  link: string
}

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected desc = "More than a club. A legacy built on passion, history and greatness."
  protected statsTitle = "stats"

  protected openVideo(link: string){
    window.open(link, "_blank")
  }

  protected box: video[] = [
    {
      img: "https://s.yimg.com/ny/api/res/1.2/td2zuFbmqrI9_C9s6lL0zA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTY0MDtoPTQxNDtjZj13ZWJw/https://media.zenfs.com/en/get_spanish_football_news_articles_403/e912aa4c834032bfb783a8da594ac5e2",
      title: "FC BARCELONA vs CELTA DE VIGO LALIGA Highlights",
      date: "26 Apr 2026",
      link: "https://www.youtube.com/watch?v=k8_Dirajz9c"
    },
    {
      img: "https://idsb.tmgrup.com.tr/ly/uploads/images/2024/03/13/319274.jpg",
      title: "FC BARCELONA vs ATLÉTICO MADRID UEFA CHAMPIONS LEAGUE Highlights",
      date: "22 Feb 2026",
      link: "https://www.youtube.com/watch?v=PKVrhezZMf4"
    },
    {
      img: "https://barcauniversal.com/wp-content/uploads/2025/05/fc-barcelona-v-villarreal-cf-la-liga-ea-sports-5-1-1024x722.jpg",
      title: "Barcelona vs SEVILLA FC LALIGA Highlights",
      date: "05 Mar 2026",
      link: "https://www.youtube.com/watch?v=s4oX2OOtOKs"
    }
  ];


  protected barcaStats: stats[] = [
    {
      quantity: '27',
      title: 'La Liga Titles',
      info: 'Most successful club in Spain'
    },
    {
      quantity: '5',
      title: 'Champions League',
      info: 'European dominance history'
    },
    {
      quantity: '100+',
      title: 'Years of History',
      info: 'Founded in 1899'
    },
    {
      quantity: '140K+',
      title: 'Camp Nou Capacity',
      info: 'One of the biggest stadiums'
    },
    {
      quantity: '98K+',
      title: 'Members (Socios)',
      info: 'Fan-owned club structure'
    }
  ];

  protected sectionTitle = "FIRST TEAM"
  protected sectionDesc = "Building the next era of Barcelona football"
  protected realDesc = "A new generation is shaping the future of the club. Young talent, tactical discipline and identity-driven football remain at the center of every performance."
  protected clubBtnTitle = "Discover More"


  protected sideCard = [
    {number: "01", title: "Elite Academy", desc: "La Masia continues producing world-class players."},
    {number: "02", title: "Winning Mentality", desc: "Competing for every trophy with fearless football."}
  ]

  protected clubStrip = [
    {number: "1899", name: "Founded"},
    {number: "98K+", name: "Socios"},
    {number: "27", name: "League Titles"},
    {number: "Global", name: "Fanbase"}
  ]

  protected clubMini = "CLUB LEGACY"
  protected history = "A history built on trophies"
  protected trophyDesc = "FC Barcelona is one of the most decorated football clubs in the world, with domestic dominance and unforgettable European nights."

  protected trophies = [
    {quantity: "27", trophy: "La Liga Titles"},
    {quantity: "5", trophy: "Champions League"},
    {quantity: "31", trophy: "Copa del Rey"},
    {quantity: "14", trophy: "Spanish Super Cup"},
    {quantity: "3", trophy: "FIFA Club World Cup"},
    {quantity: "5", trophy: "UEFA Super Cup"},

  ]
}
