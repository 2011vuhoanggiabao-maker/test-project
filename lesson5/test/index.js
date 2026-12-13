let cards = [
        {
          name: "watermelon",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmnc4HXC9jiYBCc1nnWb6LPLbtet2XBCZIGBmIChno1g&s=10",
        },
        {
          name: "watermelon",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmnc4HXC9jiYBCc1nnWb6LPLbtet2XBCZIGBmIChno1g&s=10",
        },
        {
          name: "kiwi",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC-qVwMFw0Gc-7-V5d1NiEWhd9TR1UIShmIJrFLVk7QA&s=10",
        },
        {
          name: "kiwi",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTC-qVwMFw0Gc-7-V5d1NiEWhd9TR1UIShmIJrFLVk7QA&s=10",
        },
        {
          name: "banana",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTULkdDLui5n6qVPPAo6YqjvAqLkt2fxKd2X04Smt_ufA&s=10",
        },
        {
          name: "banana",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTULkdDLui5n6qVPPAo6YqjvAqLkt2fxKd2X04Smt_ufA&s=10",
        },
        {
          name: "apple",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9CQiQTwDM0icaz7ZLMEj5drPCU_Q3UnLSdaROGKjSVg&s=10",
        },
        {
          name: "apple",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9CQiQTwDM0icaz7ZLMEj5drPCU_Q3UnLSdaROGKjSVg&s=10",
        },
        {
          name: "orange",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT-awXnfe159xn7gQvwCDGNhBX5f0rWlPNIrkMrvT9jA&s=10",
        },
        {
          name: "orange",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT-awXnfe159xn7gQvwCDGNhBX5f0rWlPNIrkMrvT9jA&s=10",
        },
        {
          name: "lemon",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9YurtTjOnK1O23r3HEakSHtu3KjMK-HJ-1aI5t38oDQ&s=10",
        },
        {
          name: "lemon",
          img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9YurtTjOnK1O23r3HEakSHtu3KjMK-HJ-1aI5t38oDQ&s=10",
        },
      ];


// ===================================
// BƯỚC 1: TẠO DANH SÁCH CÁC THẺ
// ===================================


// Trộn các thẻ
cards.sort(() => Math.random() - 0.5);


// ===================================
// BƯỚC 2: LẤY CÁC PHẦN TỬ HTML
// ===================================

let grid = document.querySelector('.grid');
let resultDisplay = document.querySelector('#result');


// ===================================
// BƯỚC 3: TẠO CÁC BIẾN CẦN THIẾT
// ===================================

let chosenCards = [];
let chosenIds = [];
let matchedIds = [];

let score = 0;
let locked = false;


// ===================================
// BƯỚC 4: TẠO 12 CHIẾC THẺ
// ===================================

function createBoard() {

    for (let i = 0; i < cards.length; i++) {

        let card = document.createElement('img');

        card.src = 'images/blank.png';

        card.setAttribute('data-id', i);

        card.addEventListener('click', flipCard);

        grid.appendChild(card);
    }
}


// ===================================
// BƯỚC 5: XỬ LÝ KHI BẤM VÀO THẺ
// ===================================

function flipCard() {

    // Không cho bấm khi đang kiểm tra 2 thẻ
    if (locked === true) {
        return;
    }

    // Lấy ID của thẻ vừa bấm
    let cardId = Number(this.getAttribute('data-id'));

    // Không cho bấm lại thẻ đã chọn
    if (chosenIds.includes(cardId)) {
        return;
    }

    // Không cho bấm thẻ đã tìm được cặp
    if (matchedIds.includes(cardId)) {
        return;
    }

    // Lưu tên trái cây và ID của thẻ
    chosenCards.push(cards[cardId].name);
    chosenIds.push(cardId);

    // Hiện hình trái cây
    this.src = cards[cardId].img;


    // Nếu đã chọn đủ 2 thẻ
    if (chosenCards.length === 2) {

        locked = true;

        let allCards = document.querySelectorAll('.grid img');

        let firstId = chosenIds[0];
        let secondId = chosenIds[1];


        // Nếu 2 thẻ giống nhau
        if (chosenCards[0] === chosenCards[1]) {

            matchedIds.push(firstId);
            matchedIds.push(secondId);

            score = score + 1;

            resultDisplay.textContent = score;

            resetBoard();

            // Nếu đã tìm đủ 6 cặp
            if (matchedIds.length === cards.length) {
                alert('Chúc mừng! Bạn đã chiến thắng!');
            }

        }

        // Nếu 2 thẻ khác nhau
        else {

            setTimeout(function() {

                allCards[firstId].src = 'images/blank.png';
                allCards[secondId].src = 'images/blank.png';

                resetBoard();

            }, 800);
        }
    }
}


// ===================================
// BƯỚC 6: ĐƯA TRÒ CHƠI VỀ TRẠNG THÁI BAN ĐẦU
// ===================================

function resetBoard() {

    chosenCards = [];
    chosenIds = [];

    locked = false;
}


// ===================================
// BƯỚC 7: BẮT ĐẦU TRÒ CHƠI
// ===================================

createBoard();