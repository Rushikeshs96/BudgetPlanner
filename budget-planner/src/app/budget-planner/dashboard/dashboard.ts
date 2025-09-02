import { Component } from '@angular/core';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { SideNav } from '../side-nav/side-nav';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [MatIconModule, SideNav, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  lastMonthsIncome=['January:$1000', 'February:$1500', 'March:$1200'];
  currentMonthIncome = '$2000';

  lastMonthsExpense=['January:$800', 'February:$1200', 'March:$1100'];
  currentMonthExpense = '$1800';


  todoTransactions = [
    {description :'Pay elecricity bill'},
    {description :'Submit monthly report'},
    {description: 'Buy groceries'},
    {description:'Call insurance Company'}
  ]

  totalCurrentMonthIncome = 2000;
  totalCurrentMonthExpense = 1800;
constructor(public router:Router){

}

get currentMonthSavings():number{
  return this.totalCurrentMonthIncome - this.totalCurrentMonthExpense;
}

  onIncome(){
    this.router.navigate(['./budget-planner/income']);
  }
  onExpense(){
    this.router.navigate(['./budget-planner/expense'])
  }
  onTodo(){
        this.router.navigate(['./budget-planner/todo'])
  }
}
