const confirmReset = `<div class="cover">
                           <div class="sub-class">
                             Are you sure you want to Reset the Game?
                            <br>
                              <br>
                                <div class="button-container">
                                  <button class="close-button">Close</button>
                                  <button class="js-reset-button">Reset</button>
                              </div>
                            </div>
                          </div>`;
    
      let score = JSON.parse(localStorage.getItem('score')) || {
      win: 0,
      tie: 0,
      lose: 0,

    }  

    document.body.addEventListener('keydown', (event) => {
      if(event.key === 'r'){
          clearInterval(intervalId);
          isAutoPlaying = false;
          document.querySelector('.js-autoplay').innerHTML = 'Auto play';
          playMove('Rock');
      } else if (event.key === 'p'){
          clearInterval(intervalId);
          isAutoPlaying = false;
          document.querySelector('.js-autoplay').innerHTML = 'Auto play';
          playMove('Paper');
      } else if (event.key === 's'){
          clearInterval(intervalId);
          isAutoPlaying = false;
          document.querySelector('.js-autoplay').innerHTML = 'Auto play';
          playMove('Scissors');
      }
    })
    
    
   let isAutoPlaying = false;
    
    let intervalId;
    
    function autoPlay(){
    
    if (!isAutoPlaying){
       intervalId = setInterval(function(){
        const move = myMove();
         playMove(move);       
          },1000);
       isAutoPlaying = true;
       document.querySelector('.js-autoplay').innerHTML = 'Stop Auto play';
    }
     else
     
     {
      clearInterval(intervalId);
      isAutoPlaying = false;  
      document.querySelector('.js-autoplay').innerHTML = 'Auto play';
    };
    
    };
    
    document.querySelector('.js-rock')
      .addEventListener('click', () => {
        clearInterval(intervalId);
        isAutoPlaying = false;
        document.querySelector('.js-autoplay').innerHTML = 'Auto play';
        playMove('Rock');
      });
    
    document.querySelector('.js-paper')
      .addEventListener('click', () => {
        clearInterval(intervalId);
        isAutoPlaying = false;
        document.querySelector('.js-autoplay').innerHTML = 'Auto play';
        playMove('Paper');
    });
    
     document.querySelector('.js-scissors')
       .addEventListener('click', () => {
          clearInterval(intervalId);
          isAutoPlaying = false;
          document.querySelector('.js-autoplay').innerHTML = 'Auto play';
          // Above so that my click can override Auto play. Same to all other elements
          playMove('Scissors');
    });
    
    document.querySelector('.js-autoplay')
      .addEventListener('click', () => {
        autoPlay();
    });
    
    document.querySelector('.js-resetbtn')
      .addEventListener('click', () => {
        wenClickReset();
        
    });
    
    
     let isReset = false;
     let wasAutoPlayingBeforeReset = false;
      
      let reset = '';
  function resetScore (){
    
    score.win = 0,
    score.tie = 0,
    score.lose = 0
    
      if (!isReset) {
          clearInterval(intervalId);
          isAutoPlaying = false;
          document.querySelector('.js-autoplay').innerText = 'Auto play';
          document.querySelector('.view').classList.add('css-result');
    }
      
     localStorage.setItem('score', JSON.stringify(score));
    
     document.querySelector('.view')
      .innerHTML = `Score Reset!`

     document.querySelector('.score')
      .innerHTML = `Win:${score.win} Tie:${score.tie} Loss:${score.lose}`;
  
  
     document.querySelector('.result')
     .innerHTML = ``;
  
    }

    function wenClickReset (){
      wasAutoPlayingBeforeReset = isAutoPlaying;
      document.querySelector('.view-reset-conf')
        .innerHTML =`${confirmReset}`;
        clearInterval(intervalId);
              isAutoPlaying = false;
              document.querySelector('.js-autoplay').innerHTML = 'Auto play';

        document.querySelector('.js-reset-button')
          .addEventListener('click', () => {
            resetScore();
            document.querySelector('.view-reset-conf')
              .innerHTML =``;
          });

          document.querySelector('.close-button')
            .addEventListener('click', () => {
              if(wasAutoPlayingBeforeReset){
                  autoPlay();
                  isAutoPlaying = true
                 
              }
                document.querySelector('.view-reset-conf')
              .innerHTML =``;
          });
    }
    
   
 function playMove(move) {
    
   const computerMove = myMove();
      
      let result = '';
      
      if (move === 'Rock'){

      
         if (computerMove === 'Rock'){
            result = 'Tie!';
        }
        
         else if (computerMove === 'Paper'){
            result = 'You lose!';
        }
        
        else if (computerMove === 'Scissors'){
            result = 'You lose!';
     }
        
      }
      
        else if (move === 'Paper') {
      
          if (computerMove === 'Rock'){
              result = 'You win!';
        }
        
         else if (computerMove === 'Paper'){
            result = 'Tie!';
        }
        
        else if (computerMove === 'Scissors'){
            result = 'You win!';
        }
        
      }
      
      else if (move === 'Scissors') {
        
          if (computerMove === 'Rock'){
            result = 'You lose!';
        }
        
          else if (computerMove === 'Paper'){
            result = 'You lose!';
        }
        
          else if (computerMove === 'Scissors'){
            result = 'Tie!';
        }
      }
        
      
      if (result === 'You win!'){
          score.win++;
      }
      
      else if(result === 'Tie!'){
          score.tie++;
      }
      
      else if(result === 'You lose!'){
        score.lose++;
      }
      
 localStorage.setItem('score', JSON.stringify(score));
   
     console.log(`You chose ${move}. Computer chose ${computerMove}. ${result}.
Win:${score.win}.Tie:${score.tie}. Loss:${score.lose}`);

    document.querySelector('.result')
    .innerHTML =`${result}`;
    
 document.querySelector('.view')
    .innerHTML =`
   
    You <img class="emojis-img" src="images/${move}-emoji.png" alt=""> 
  
   <img class ="emojis-img" src="images/${computerMove}-emoji.png" alt=""> Computer.`;
   
   document.querySelector('.score')
   .innerHTML = `
  Win:${score.win}.Tie:${score.tie}. Loss:${score.lose}`;
   }
    
   
    function myMove () {
    
      let computerMove ='';
    
      const randomNumber = Math.random();
    
      if (randomNumber >= 0 && randomNumber < 1/3) {
      
        computerMove = 'Rock';
        
      } else if (randomNumber >= 1/3 && randomNumber < 2/3) {
      
        computerMove = 'Paper';
        
      }
      
      else if (randomNumber >= 2/3 && randomNumber < 1) {
      
        computerMove = 'Scissors';
      }
      
      return computerMove;
    }