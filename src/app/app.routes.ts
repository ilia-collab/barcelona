import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { History } from './pages/history/history';
import { Shop } from './pages/shop/shop';
import { Squad } from './pages/squad/squad';
import { Tickets } from './pages/tickets/tickets';


export const routes: Routes = [
    {
        path: "",
        component: Home,
        title: "Home"
    },
        {
        path: "squad",
        component: Squad,
        title: "Squad"
    },
        {
        path: "tickets",
        component: Tickets,
        title: "Tickets"
    },
        {
        path: "history",
        component: History,
        title: "History"
    },
        {
        path: "shop",
        component: Shop,
        title: "Shop"
    },
    {
        path: "**",
        redirectTo: "home"
    }
];
