/** Pure finance and history rules shared by the UI and its unit tests. */
export function calculateTotals(entries){
  return entries.reduce((totals,entry)=>{
    const amount=Number(entry.amountPaise)||0;
    if(entry.type==='income')totals.incomePaise+=amount;
    if(entry.type==='expense')totals.expensePaise+=amount;
    if(entry.type==='save')totals.savedPaise+=amount;
    if(entry.type==='withdraw')totals.savedPaise-=amount;
    if(entry.type==='income'||entry.type==='withdraw')totals.cashPaise+=amount;
    if(entry.type==='expense'||entry.type==='save')totals.cashPaise-=amount;
    return totals;
  },{incomePaise:0,expensePaise:0,savedPaise:0,cashPaise:0});
}

export function calculateAccountBalances(accounts,entries){
  const balances=Object.fromEntries(accounts.map(account=>[account.id,0]));
  for(const entry of entries){
    if(entry.type==='income')balances[entry.accountId||'wallet']=(balances[entry.accountId||'wallet']||0)+entry.amountPaise;
    else if(entry.type==='expense')balances[entry.accountId||'wallet']=(balances[entry.accountId||'wallet']||0)-entry.amountPaise;
    else if(entry.type==='save'){balances.wallet-=entry.amountPaise;balances.savings+=entry.amountPaise;}
    else if(entry.type==='withdraw'){balances.savings-=entry.amountPaise;balances.wallet+=entry.amountPaise;}
    else if(entry.type==='transfer'){balances[entry.fromAccountId]-=entry.amountPaise;balances[entry.toAccountId]+=entry.amountPaise;}
  }
  return balances;
}

export function calculateMoneyOutlook({availablePaise,dailyExpensesPaise,balanceDeltaPaise=0,savingsTargetPaise=0,savingsDays=0}){
  const availableNowPaise=Math.max(0,Number(availablePaise)+Number(balanceDeltaPaise)||0);
  const dailyExpense=Math.max(0,Number(dailyExpensesPaise)||0);
  const target=Math.max(0,Number(savingsTargetPaise)||0);
  const timeframe=Math.max(0,Number(savingsDays)||0);
  return {
    availableNowPaise,
    dailyExpensesPaise:dailyExpense,
    estimatedDaysToLast:dailyExpense?Math.floor(availableNowPaise/dailyExpense):null,
    savingsTargetPaise:target,
    savingsDays:timeframe,
    dailySavingsPaise:target&&timeframe?Math.ceil(target/timeframe):null
  };
}

export function goalMath(savedPaise,targetPaise,dueDate,today){
  const target=Math.max(0,Number(targetPaise)||0),saved=Math.max(0,Number(savedPaise)||0),remaining=Math.max(0,target-saved);
  const days=dueDate&&today?Math.ceil((Date.parse(`${dueDate}T12:00:00`)-Date.parse(`${today}T12:00:00`))/86400000):null;
  return {remainingPaise:remaining,progress:target?Math.min(1,saved/target):0,days,dailyPaise:days>0?Math.ceil(remaining/days):0};
}

export function bankTier(progress){
  if(progress>=1)return 4;
  if(progress>=.75)return 3;
  if(progress>=.5)return 2;
  if(progress>=.25)return 1;
  return 0;
}

export function filterAndSort(entries,{query='',category='',from='',to='',sort='newest'}={}){
  const q=String(query).trim().toLowerCase();
  const filtered=entries.filter(t=>(!category||t.category===category)&&(!from||t.date>=from)&&(!to||t.date<=to)&&(!q||`${t.note||''} ${t.category||''} ${t.type||''}`.toLowerCase().includes(q)));
  const tie=(a,b)=>String(a.id).localeCompare(String(b.id));
  if(sort==='oldest')filtered.sort((a,b)=>a.date.localeCompare(b.date)||tie(a,b));
  else if(sort==='amount-high')filtered.sort((a,b)=>b.amountPaise-a.amountPaise||b.date.localeCompare(a.date)||tie(a,b));
  else if(sort==='amount-low')filtered.sort((a,b)=>a.amountPaise-b.amountPaise||b.date.localeCompare(a.date)||tie(a,b));
  else filtered.sort((a,b)=>b.date.localeCompare(a.date)||tie(b,a));
  return filtered;
}
