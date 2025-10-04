$(document).ready(function(){
    // vars
    let tableBody = document.querySelector('.tableBody')
    let c = 1
    

    // search
    $('.searchBtn').click(function(){
        let target = $('.searchInp').val().toLowerCase()
        
        let rows = $('.myTable tbody tr')
        
        rows.each(function(index , row){

            row.classList.add('d-none')

            for(let i=0 ; i<4 ; i++){
                let item = row.children[i].textContent.toLowerCase()
                
                if(item.includes(target)){
                    row.classList.remove('d-none')   
                }
            }
        })
    })

    // add
    $('.btnAdd').click(function(){

        let nameVal = $('#name').val()
        let lnameVal = $('#Lname').val()
        let emailVal = $('#email').val()

        if(nameVal.trim() == '' || lnameVal.trim() == '' || emailVal.trim() == ''){
            alert('the text has not entered!')
        }else{
            let newRow = document.createElement('tr')

            newRow.innerHTML = `
                <td class=" d-flex justify-content-center">${c}</td>
                <td>${nameVal}</td>
                <td>${lnameVal}</td>
                <td>${emailVal}</td>
                <td class=" d-flex justify-content-center">
                    <button class="remoBtn" onclick="remo(this)">
                        <i class="bi bi-person-dash"></i>
                    </button>
                </td>
            `
            tableBody.append(newRow)

            c++
        }
    })

    

})
// remove
function remo(x) {
    x.closest('tr').remove()
}