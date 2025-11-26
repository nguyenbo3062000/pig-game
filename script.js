`use strict`;
//selecting element
const player0El = document.querySelector(`.player--0`);
const player1El = document.querySelector(`.player--1`);
const score0El = document.querySelector(`#score--0`);
const score1El = document.getElementById(`score--1`);
const diceEl = document.querySelector(`.dice`);
const current0El = document.getElementById(`current--0`);
const current1El = document.getElementById(`current--1`);
const btnNew = document.querySelector(`.btn--new`);
const btnRoll = document.querySelector(`.btn--roll`);
const btnHold = document.querySelector(`.btn--hold`);
//Starting conditions#
//tại sao lại có đoạn code khai báo let ở đây vì nếu đưa hết các biến vào function thì
//thì code đó chỉ chạy dc trong hàm mà đã khai báo biến cho nên sẽ khai báo ở ngoài rồi gán giá trị cho nó trong hàm
let scores, currentScore, activePlayer, playing;
const init = function () {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;

  diceEl.classList.add(`hidden`);
  player0El.classList.remove(`player--winner`);
  player1El.classList.remove(`player--winner`);
  player0El.classList.add(`player--active`);
  player1El.classList.remove(`player--active`);
};
const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle(`player--active`);
  player1El.classList.toggle(`player--active`);
};
//Rolling dice functionality
btnRoll.addEventListener(`click`, function () {
  if (playing) {
    //1.Lệnh chọn số ngầu nhiên
    const dice = Math.trunc(Math.random() * 6) + 1;

    //2.display dice
    diceEl.classList.remove(`hidden`);
    diceEl.src = `dice-${dice}.png`;
    //đoạn code ở  trên để hiển thị hình ảnh con xúc sắc khi bấm dice roll
    //3 kiểm tra xem con xúc sắc có phải là 1 hay không
    if (dice !== 1) {
      //thêm điểm số vào current score
      currentScore = currentScore + dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore; //hiển thị người đang chơi
      //same currentScore +=dice //change later(sau khi thay đỏi)
    } else {
      //đến lượt người tiếp
      switchPlayer();
    }
  }
});
btnHold.addEventListener(`click`, function () {
  //1 tổng điểm của người chơi
  if (playing) {
    scores[activePlayer] += currentScore;
    //scores[1]=scores[1]+currentScore
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];
    //2.check xem ai da cos 100
    if (scores[activePlayer] >= 100) {
      //Finish the game
      playing = false;
      diceEl.classList.add(`hidden`);
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add(`player--winner`);
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove(`player--active`);
    } else {
      //chuyeern sang nguoi tiep theo
      switchPlayer();
    }
  }
});
btnNew.addEventListener(`click`, init);
