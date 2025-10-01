const toConfirmAll = (e)=>{
    let confirmed = confirm("Do you want to delete all listing?")
    if(!confirmed)
        e.preventDefault();
}

const toConfirm = (e)=>{
    let confirmed = confirm("Do you want to delete?")
    if(!confirmed)
        e.preventDefault();
}