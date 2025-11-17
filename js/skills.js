// console.log('hello')
const skillsSection = document.getElementById('skills')

const skillsExperience = [
    {type:'Python', years: 8},
    {type:'Github', years:  9},
    {type:'Javascript', years:  5},
    {type:"AWS", years:  2},
    {type:"Terraform", years:  2},
    {type:'HTML/CSS', years:  3},
    {type:'Node.js', years:  2},
    {type:'React', years:  2},
    {type:'MS Azure', years:  3},
    {type:'Bicep', years: 3},
    {type:'Docker', years:  4},
    {type:"PHP", years:  2},
    {type:'Linux', years:  6}
]

let skillsHTML = ''
let skillMax = 9
skillsExperience.forEach( skill => {
    // console.log((Math.round(skill.years * 100) / skillMax)) 
    test = Math.round(skill.years * 100  / skillMax)
    console.log(test)
    // skillsHTML +=  `<div class="skill_item">
    //                         <h4>${skill.type} <span class="counter">${skill.years}</span> years</h4>
    //                         <div class="progress_br">
    //                             <div class="progress">
    //                                 <div 
    //                                     class="progress-bar" 
    //                                     role="progressbar" 
    //                                     aria-valuenow="${Math.round(skill.years * 100  / skillMax)}" 
    //                                     aria-valuemin="0" 
    //                                     aria-valuemax="100">
    //                                 </div>
    //                             </div>
    //                         </div>
    //                         `
    skillsHTML +=  `
        <div class="skill_item">
            <h4>${skill.type} <span class="counter">${skill.years}</span> years</h4>
            <div class="progress_br">
                <div class="progress">
                    <div 
                        class="progress-bar" 
                        role="progressbar" 
                        aria-valuenow="${Math.round(skill.years * 100  / skillMax)}" 
                        aria-valuemin="0" 
                        aria-valuemax="100">
                    </div>
                </div>
            </div>
        </div>
    `


})

skillsSection.innerHTML =skillsHTML