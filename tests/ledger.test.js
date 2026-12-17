import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateTotals,calculateAccountBalances,calculateMoneyOutlook,goalMath,filterAndSort,bankTier} from '../ledger.js';

test('cash and goal savings remain separate from ordinary spending',()=>{
  const totals=calculateTotals([
    {type:'income',amountPaise:100000},{type:'expense',amountPaise:25000},
    {type:'save',amountPaise:50000},{type:'withdraw',amountPaise:10000}
  ]);
  assert.deepEqual(totals,{incomePaise:100000,expensePaise:25000,savedPaise:40000,cashPaise:35000});
});

test('account balances apply spending and transfers to the right accounts',()=>{
  const accounts=[{id:'wallet'},{id:'savings'},{id:'holiday'}];
  const entries=[
    {type:'income',accountId:'wallet',amountPaise:30000},
    {type:'expense',accountId:'wallet',amountPaise:5000},
    {type:'transfer',fromAccountId:'wallet',toAccountId:'savings',amountPaise:10000},
    {type:'transfer',fromAccountId:'savings',toAccountId:'holiday',amountPaise:2000}
  ];
  assert.deepEqual(calculateAccountBalances(accounts,entries),{wallet:15000,savings:8000,holiday:2000});
});

test('budget estimates money runway from daily expenses and calculates a daily savings target',()=>{
  const example=calculateMoneyOutlook({availablePaise:300000,dailyExpensesPaise:10000,savingsTargetPaise:100000,savingsDays:10});
  assert.equal(example.estimatedDaysToLast,30);
  assert.equal(example.dailySavingsPaise,10000);

  const updated=calculateMoneyOutlook({availablePaise:300000,dailyExpensesPaise:10000,savingsTargetPaise:100000,savingsDays:10,balanceDeltaPaise:-20000});
  assert.equal(updated.availableNowPaise,280000);
  assert.equal(updated.estimatedDaysToLast,28);
  assert.equal(updated.dailySavingsPaise,10000);
});

test('budget rounds the daily savings target up to the next paise',()=>{
  const result=calculateMoneyOutlook({availablePaise:10000,dailyExpensesPaise:1000,savingsTargetPaise:1000,savingsDays:3});
  assert.equal(result.dailySavingsPaise,334);
  assert.equal(result.estimatedDaysToLast,10);
});

test('goal math tracks progress and rounds the daily pace up',()=>{
  const result=goalMath(25000,100000,'2026-12-25','2026-12-15');
  assert.equal(result.progress,.25);assert.equal(result.remainingPaise,75000);assert.equal(result.days,10);assert.equal(result.dailyPaise,7500);
});

test('goal math caps progress at the target and reports an overdue date',()=>{
  const result=goalMath(120000,100000,'2026-12-10','2026-12-15');
  assert.equal(result.progress,1);assert.equal(result.days,-5);assert.equal(result.dailyPaise,0);assert.equal(result.remainingPaise,0);
});

test('bank upgrades at each savings threshold',()=>{
  assert.deepEqual([0,.2499,.25,.4999,.5,.7499,.75,.9999,1].map(bankTier),[0,0,1,1,2,2,3,3,4]);
});

test('history filters and sorts use the same deterministic date and id tie break',()=>{
  const entries=[{id:'a',date:'2026-12-15',amountPaise:300,category:'Food',type:'expense',note:'snack'},{id:'b',date:'2026-12-15',amountPaise:200,category:'Food',type:'expense',note:'lunch'},{id:'c',date:'2026-12-14',amountPaise:100,category:'Travel',type:'expense',note:'bus'}];
  assert.deepEqual(filterAndSort(entries).map(x=>x.id),['b','a','c']);
  assert.deepEqual(filterAndSort(entries,{category:'Food',from:'2026-12-15',to:'2026-12-15',sort:'amount-high'}).map(x=>x.id),['a','b']);
  assert.deepEqual(filterAndSort(entries,{query:'bus',sort:'oldest'}).map(x=>x.id),['c']);
});
