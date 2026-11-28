import { Chess } from 'chess.js'
const gameInfo = JSON.parse(sessionStorage.getItem('game'))
console.log(gameInfo)
const params = new URLSearchParams(window.location.search)
const user = params.get('user')
const isUserWhite = gameInfo.white.username.toLowerCase() === user.toLowerCase()
let opponent = isUserWhite ? gameInfo.black : gameInfo.white
console.log(user)
const chess = new Chess()
chess.loadPgn(gameInfo.pgn)
const game = {
    headers: chess.getHeaders(),
    moves: chess.history({verbose: true}),
    positions: [],
    chessNotation: [],
    isMovesCapture: [],
    userCapturedPieces: [],
    opponentCapturedPieces: [],
    timeRemain: [],
    whiteTime:[],
    blackTime:[],
    startTime: '',
    moveNumbers: chess.moveNumber()
}
game.startTime = `${(String(Math.floor((game.headers.TimeControl.split('+')[0]) / 60))).padStart(2,'0')}:${
    (String(Math.floor((game.headers.TimeControl.split('+')[0]) % 60))).padStart(2,'0')}`
game.positions = game.moves.map((move) => 
    move.after
)
game.chessNotation = game.moves.map(move => 
    move.san
)
game.isMovesCapture = game.moves.map(move => 
    move.san.includes('x')
)
game.opponentCapturedPieces = game.moves.map((_, moveIndex)=> {
    const iterateUntil = moveIndex + 1
    const arrayOfCapturedPieces = game.moves.map((move, moveIndex) => {
        if((move.color === 'w' && !isUserWhite) || (move.color === 'b' && isUserWhite)){
            return
        }
        let capturedPiece
        if(moveIndex < iterateUntil){
            capturedPiece = move.captured
        }
        if(capturedPiece){
            return capturedPiece
        }
    }).filter(elementOfArray => {
        return(elementOfArray)
    })
    return arrayOfCapturedPieces
})
game.userCapturedPieces = game.moves.map((_, moveIndex)=> {
    const iterateUntil = moveIndex + 1
    const arrayOfCapturedPieces = game.moves.map((move, moveIndex) => {
        if((move.color === 'w' && isUserWhite) || (move.color === 'b' && !isUserWhite)){
            return
        }
        let capturedPiece
        if(moveIndex < iterateUntil){
            capturedPiece = move.captured
        }
        if(capturedPiece){
            return capturedPiece
        }
    }).filter(elementOfArray => {
        return(elementOfArray)
    })
    return arrayOfCapturedPieces
})
game.timeRemain = chess.getComments().map((time, index) => {
    let timeArray = time.comment.slice(6,-1).split(':')
    timeArray[timeArray.length - 1] = timeArray.at(-1).split('.')
    timeArray = timeArray.flat()
    let formattedTime
    if(timeArray[0] === '0'){
        formattedTime = `${timeArray[1].padStart(2,'0')}:${timeArray[2].padStart(2,'0')}`
        return formattedTime
    }
    formattedTime = `${timeArray[0].padStart(2,'0')}:${timeArray[1].padStart(2,'0')}:${timeArray[2].padStart(2,'0')}`
    return formattedTime
}).filter(element => element)
game.whiteTime = game.timeRemain.filter((_,index) => {
    return (index % 2 === 0)
})
game.blackTime = game.timeRemain.filter((_,index) => {
    return (index % 2 === 1)
})
console.log(game.timeRemain)
console.log(game.whiteTime)
console.log(game.blackTime)


const opponentProfileDiv = document.getElementById('opponentProfileDiv')
const opponentProfile = document.getElementById('opponentProfile')
const opponentUsername = document.getElementById('opponentUsername')
const opponentFlag = document.getElementById('opponentFlag')
const pawnUser = document.getElementById('pawnUser')
const bishopUser = document.getElementById('bishopUser')
const knightUser = document.getElementById('knightUser')
const rookUser = document.getElementById('rookUser')
const queenUser = document.getElementById('queenUser')
const opponentTime = document.getElementById('opponentTime')
const userTime = document.getElementById('userTime')
const userProfileDiv = document.getElementById('userProfileDiv')
const userProfile = document.getElementById('userProfile')
const userUsername = document.getElementById('userUsername')
const userFlag = document.getElementById('userFlag')
const pawnOpponent = document.getElementById('pawnOpponent')
const bishopOpponent = document.getElementById('bishopOpponent')
const knightOpponent = document.getElementById('knightOpponent')
const rookOpponent = document.getElementById('rookOpponent')
const queenOpponent = document.getElementById('queenOpponent')

const goToStartBtn = document.getElementById('goToStartBtn')
const goPreviousBtn = document.getElementById('goPreviousBtn')
const autoplayBtn = document.getElementById('autoplayBtn')
const goNextBtn = document.getElementById('goNextBtn')
const goToEndBtn = document.getElementById('goToEndBtn')

const openingDisplay = document.getElementById('openingDisplay')
const notationList = document.getElementById('notationList')
const playerExplorer = document.getElementById('playerExplorer')

const rankNotations = document.getElementById('rankNotationsDiv')
const fileNotations = document.getElementById('fileNotationsDiv')

const moveSound = () => new Audio('../Assets/move-self.mp3').play()
const captureSound = () => new Audio('../Assets/capture.mp3').play()

const baseAPI = 'https://api.chess.com/pub'

let isAutoPlay = false
let autoplay 
let moveDivs

let userProfileData
let opponentProfileData

const chessBoard = document.getElementById('chessBoard')
const lightSquareStyle = ['h-16.25', 'w-16.25', 'bg-[#61647A]', 'aspect-square', 'w-full' ,]
const darkSquareStyle = ['h-16.25', 'w-16.25', 'bg-[#252534]', 'aspect-square', 'w-full' ,]

const moveDivStyle = ['flex', 'justify-between', 'px-3','mx-1', 'items-center', 'rounded-lg']
const moveNumberStyle = ['text-white/60', 'font-semibold', 'text-xs']
const whiteMoveStyle = ['text-white/70', 'font-bold' ,'text-xs', 'cursor-pointer', 'relative', 'overflow-visible']
const blackMoveStyle = ['text-white/70','font-bold', 'text-xs', 'cursor-pointer', 'relative', 'overflow-visible']
const timeDivStyle = ['flex', 'flex-col']
const whiteTimeStyle = ['text-white/90', 'font-bold', 'text-[11px]']
const blackTimeStyle = ['text-white/40', 'font-bold' ,'text-[11px]']

const fileList = ['a','b','c','d','e','f','g','h']
let chessSquares = []
let isSquareOpposite = false
let moveCount = 0
function generateRanksFiles(){
    // Generating Ranks
    for(let i = 1; i <= 8; i++){
        const rank = document.createElement('p')
        rank.textContent = i
        if(isUserWhite){
            rankNotations.append(rank)
        }
        else{
            rankNotations.prepend(rank)
        }
    }

    // Generating Files
    for(let i = 0; i < 8; i++){
        const file = document.createElement('p')
        file.textContent = fileList[i]
        if(isUserWhite){
            fileNotations.append(file)
        }
        else{
            fileNotations.prepend(file)
        }
    }
}
function generateChessBoard(){
    for(let i = 0; i < 64 ; i++){
        const square = document.createElement('div')
        let col = i % 8
        let rank = 8 - (Math.floor(i / 8))
        const file = fileList[col]
        if(i % 8 === 0){
            if(i % 16 === 0){
               isSquareOpposite = false
            }
            else{
                isSquareOpposite = true
            }
        }
        if(i % 2 === 0){
            square.classList.add(...( isSquareOpposite ? darkSquareStyle : lightSquareStyle))
        }
        else{
            square.classList.add(...( isSquareOpposite ? lightSquareStyle : darkSquareStyle))
        }
        square.dataset.notation = `${file}${rank}`
        chessSquares.push(square)
        if(isUserWhite){
            chessBoard.append(square)
        }
        else{
            chessBoard.prepend(square)
        }
    }
}
function updateChessBoard(){
    // Playing The Move Sound
    if(moveCount > 0 && moveCount !== game.positions.length){
        if(game.isMovesCapture[moveCount - 1]){
        captureSound()
        }
        else{
            moveSound()
        }
    }
    // Highlight The Move We are On, On the Notation List
    if(moveDivs){
        moveDivs.forEach(div => {
            div.classList.remove('bg-white/6')
        })
        if(moveCount > 0){
                moveDivs[Math.ceil(moveCount / 2) - 1].classList.add('bg-white/6')
            }
    }
    
    
    // Update Time
    displayTime()
    // Calculate Captured Pieces Pieces
    displayCapturedPieces()

    //Setting Up The Board
    let FENPosition
    if(moveCount == 0){
        FENPosition = game.moves[0].before
    }
    else{
        FENPosition = game.positions[moveCount - 1]
    }
    const FENranks = FENPosition.split('/')
    FENranks[7] = FENranks[7].split(' ', 1).join()
    const ranks = []
    FENranks.forEach(FENrank =>{
        ranks.push([])
        for(let square of FENrank){
            if('12345678'.includes(square)){
                for(let i = Number(square); i > 0; i-- ){
                    ranks.at(-1).push('_')
                }
            }
            else{
                ranks.at(-1).push(square)
            }
        }
    })
    console.log(ranks)
    chessSquares.forEach(square => {
        square.innerHTML = ''
        let rank
        const squareNotation = square.dataset.notation
        switch(true){
            case squareNotation.includes('8'):
                rank = ranks[0]
             checkFile(square ,squareNotation, rank)
                break
            case squareNotation.includes('7'):
                rank = ranks[1]
             checkFile(square ,squareNotation, rank)
                break
            case squareNotation.includes('6'):
                rank = ranks[2]
             checkFile(square ,squareNotation, rank)
                break
            case squareNotation.includes('5'):
                rank = ranks[3]
             checkFile(square ,squareNotation, rank)
                break
            case squareNotation.includes('4'):
                rank = ranks[4]
             checkFile(square ,squareNotation, rank)
                break
            case squareNotation.includes('3'):
                rank = ranks[5]
             checkFile(square ,squareNotation, rank)
                break
            case squareNotation.includes('2'):
                rank = ranks[6]
             checkFile(square ,squareNotation, rank)
                break
            case squareNotation.includes('1'):
                rank = ranks[7]
             checkFile(square ,squareNotation, rank)
                break

        }
    })
    console.log(moveCount)
}
function checkFile(square, squareNotation, rank){
    switch(true){
        case squareNotation.includes('a'):
            addPieceToSquare(square, rank[0])
            break
        case squareNotation.includes('b'):
            addPieceToSquare(square, rank[1])
            break
        case squareNotation.includes('c'):
            addPieceToSquare(square, rank[2])
            break
        case squareNotation.includes('d'):
            addPieceToSquare(square, rank[3])
            break
        case squareNotation.includes('e'):
            addPieceToSquare(square, rank[4])
            break
        case squareNotation.includes('f'):
            addPieceToSquare(square, rank[5])
            break
        case squareNotation.includes('g'):
            addPieceToSquare(square, rank[6])
            break
        case squareNotation.includes('h'):
            addPieceToSquare(square, rank[7])
    }
}
function addPieceToSquare(square, pieceCode){
    let pieceSrc
    let isThereAPiece = true
    switch(pieceCode){
        case 'P':
         pieceSrc = '../Assets/White Pawn.png'
            break
        case 'N':
         pieceSrc = '../Assets/White Knight.png'
            break
        case 'B':
         pieceSrc = '../Assets/White Bishop.png'
            break
        case 'R':
         pieceSrc = '../Assets/White Rook.png'
            break
        case 'Q':
         pieceSrc = '../Assets/White Queen.png'
         break
        case 'K':
            pieceSrc = '../Assets/White King.png'
            break
        case 'p':
         pieceSrc = '../Assets/Black Pawn.png'
            break
        case 'n':
            pieceSrc = '../Assets/Black Knight.png'
            break
        case 'b':
            pieceSrc = '../Assets/Black Bishop.png'
            break
        case 'r':
            pieceSrc = '../Assets/Black Rook.png'
            break
        case 'q':
            pieceSrc = '../Assets/Black Queen.png'
            break
        case 'k':
            pieceSrc = '../Assets/Black King.png'
            break
        default:
            isThereAPiece = false
    }
    if(isThereAPiece){
        const piece = document.createElement('img')
        piece.src = pieceSrc
        piece.draggable = false
        piece.classList.add('select-none')
        square.append(piece)
    }
}
function displayTime(){
    // Start Time
    if(moveCount === 0){
        userTime.textContent = game.startTime
        opponentTime.textContent = game.startTime
        return
    }
    const currentMoveColor = game.moves[moveCount - 1].color
    // User
    if(currentMoveColor === 'w'){
        if(isUserWhite){
            userTime.textContent = game.timeRemain[moveCount - 1]
            opponentTime.textContent = game.timeRemain[moveCount - 2] || opponentTime.textContent
        }
        else{
            userTime.textContent = game.timeRemain[moveCount - 2] || userTime.textContent
            opponentTime.textContent = game.timeRemain[moveCount - 1] 
        }
    }
    if(currentMoveColor === 'b'){
        if(isUserWhite){
            userTime.textContent = game.timeRemain[moveCount - 2] 
            opponentTime.textContent = game.timeRemain[moveCount - 1] 
        }
        else{
            userTime.textContent = game.timeRemain[moveCount - 2] || userTime.textContent
            opponentTime.textContent = game.timeRemain[moveCount - 1] 
        }
    }
}
function updateNotation(){
    // Opening"
    let opening = game.headers.ECOUrl.split('/').pop().split('-')
    opening = opening.filter(element => !(/\d/.test(element)))
    opening = opening.join(' ')
    openingDisplay.textContent = opening
    moveDivs = []
    // Notation
    for(let i = 1; i <= game.moveNumbers; i++){

    const moveDiv = document.createElement('div')
    moveDivs.push(moveDiv)
    const moveNumber = document.createElement('p')
    const whiteMove = document.createElement('p')
    const blackMove = document.createElement('p')
    const timeDiv = document.createElement('div')
    const whiteTime = document.createElement('p')
    const blackTime = document.createElement('p')

    moveDiv.classList.add(...moveDivStyle)
    moveNumber.classList.add(...moveNumberStyle)
    whiteMove.classList.add(...whiteMoveStyle)
    blackMove.classList.add(...blackMoveStyle)
    timeDiv.classList.add(...timeDivStyle)
    whiteTime.classList.add(...whiteTimeStyle)
    blackTime.classList.add(...blackTimeStyle)

    moveNumber.textContent = `${i}.`
    whiteMove.textContent = game.chessNotation[((i * 2) - 2)]
    whiteMove.addEventListener('click', () => {
        moveCount = (i * 2) - 1
        updateChessBoard()
    })
    blackMove.textContent = game.chessNotation[(i * 2) - 1]
    blackMove.addEventListener('click', () => {
        moveCount = (i * 2)
        updateChessBoard()
    });
    
    let whitePrevTimeSeconds
    let whitePrevTimeMinutes
    if(i === 1){
        whitePrevTimeSeconds = (Number(game.startTime.split(':')[1]))
        whitePrevTimeMinutes = (Number(game.startTime.split(':')[0]))
    }
    else{
        whitePrevTimeSeconds = (Number(game.whiteTime[i - 2].split(':')[1]))
        whitePrevTimeMinutes = (Number(game.whiteTime[i - 2].split(':')[0]))
    }
    const whiteCurrentTimeSeconds = (Number(game.whiteTime[i - 1].split(':')[1]))
    console.log(game.whiteTime[i - 1].split(':'))
    const whiteCurrentTimeMinutes = (Number(game.whiteTime[i - 1].split(':')[0]))
    
    const whitePrevTime = (whitePrevTimeMinutes * 60) + whitePrevTimeSeconds
    const whiteCurrentTime = (whiteCurrentTimeMinutes * 60) + whiteCurrentTimeSeconds
    const whiteTimeUsed = whitePrevTime - whiteCurrentTime
    const whiteTookAMin = whiteTimeUsed >= 60
    whiteTime.textContent = whiteTookAMin ? `${Math.floor(whiteTimeUsed / 60)}:${whiteTimeUsed % 60}` : `${whiteTimeUsed}s`
    
    let blackPrevTimeSeconds
    let blackPrevTimeMinutes
    if(i === 1){
        blackPrevTimeSeconds = (Number(game.startTime.split(':')[1]))
        blackPrevTimeMinutes = (Number(game.startTime.split(':')[0]))
    }
    else{
        blackPrevTimeSeconds = (Number(game.blackTime[i - 2].split(':')[1]))
        blackPrevTimeMinutes = (Number(game.blackTime[i - 2].split(':')[0]))
    }
    if(game.blackTime[i-1]){
        const blackCurrentTimeSeconds = (Number(game.blackTime[i - 1].split(':')[1]))
    const blackCurrentTimeMinutes = (Number(game.blackTime[i - 1].split(':')[0]))
    
    const blackPrevTime = (blackPrevTimeMinutes * 60) + blackPrevTimeSeconds
    const blackCurrentTime = (blackCurrentTimeMinutes * 60) + blackCurrentTimeSeconds
    const blackTimeUsed = blackPrevTime - blackCurrentTime
    const blackTookAMin = blackTimeUsed >= 60
    blackTime.textContent = blackTookAMin ? `${Math.floor(blackTimeUsed / 60)}:${blackTimeUsed % 60}` : `${blackTimeUsed}s`
    }

    
    console.log(whiteTime.textContent)
    console.log(blackTime.textContent)

    notationList.append(moveDiv)
    moveDiv.append(moveNumber)
    moveDiv.append(whiteMove)
    moveDiv.append(blackMove)
    moveDiv.append(timeDiv)
    timeDiv.append(whiteTime)
    timeDiv.append(blackTime);
    [whiteMove, blackMove].forEach((element) => {
        let tooltip
        element.addEventListener('mouseenter', () => {
            console.log('hi')
            tooltip = document.createElement('div')
            const tooltipStyle = ['absolute', 'px-2','py-2','rounded-lg', 'text-center', 'bg-[hsl(0_0%_20%)]', 'text-[12px]', '-right-20', 'top-0', 'whitespace-nowrap', 'animate-fade-in']
            tooltip.classList.add(...tooltipStyle)
            tooltip.textContent = 'View This Move'
            element.append(tooltip)
        })
        element.addEventListener('mouseleave', () => {
            if(element.contains(tooltip)){
                element.removeChild(tooltip)
                tooltip = ''
            }
        })
    })
    }
}
function displayCapturedPieces(){
    [pawnUser,knightUser,bishopUser,rookUser,queenUser,
        pawnOpponent,knightOpponent,bishopOpponent,rookOpponent,queenOpponent].forEach((element) => 
            element.innerHTML = ''
        )
    // User
    if(moveCount === 0){
        return
    }
    game.userCapturedPieces[moveCount - 1].forEach((capturedPiece) => {
        if(!capturedPiece){
            return
        }
        isUserWhite
        const piece = document.createElement('img')
        piece.classList.add('h-5', 'w-5')
        switch(capturedPiece){
            case 'p':
                piece.src = isUserWhite ? '../Assets/White Pawn.png':'../Assets/Black Pawn.png'
                pawnUser.append(piece)
                break
            case 'n':
                piece.src =  isUserWhite ?  '../Assets/White Knight.png' :'../Assets/Black Knight.png'
                knightUser.append(piece)
                break
            case 'b':
                piece.src = isUserWhite ?  '../Assets/White Bishop.png' : '../Assets/Black Bishop.png'
                bishopUser.append(piece)
                break
            case 'r':
                piece.src = isUserWhite ? '../Assets/White Rook.png' : '../Assets/Black Rook.png'
                rookUser.append(piece)
                break
            case 'q':
                piece.src = isUserWhite ?  '../Assets/White Queen.png' : '../Assets/Black Queen.png'
                queenUser.append(piece)
                break
        }
        
    })
    // User
    game.opponentCapturedPieces[moveCount - 1].forEach((capturedPiece) => {
        if(!capturedPiece){
            return
        }
        isUserWhite
        const piece = document.createElement('img')
        piece.classList.add('h-5', 'w-5')
        switch(capturedPiece){
            case 'p':
                piece.src = !isUserWhite ? '../Assets/White Pawn.png':'../Assets/Black Pawn.png'
                pawnOpponent.append(piece)
                break
            case 'n':
                piece.src =  !isUserWhite ?  '../Assets/White Knight.png' :'../Assets/Black Knight.png'
                knightOpponent.append(piece)
                break
            case 'b':
                piece.src = !isUserWhite ?  '../Assets/White Bishop.png' : '../Assets/Black Bishop.png'
                bishopOpponent.append(piece)
                break
            case 'r':
                piece.src = !isUserWhite ? '../Assets/White Rook.png' : '../Assets/Black Rook.png'
                rookOpponent.append(piece)
                break
            case 'q':
                piece.src = !isUserWhite ?  '../Assets/White Queen.png' : '../Assets/Black Queen.png'
                queenOpponent.append(piece)
                break
        }
        
    })
}
function updatePlayersName(){
    // User
    userUsername.textContent = user

    // Opponent
    opponentUsername.textContent = opponent.username
}
async function updateProfilePictures(){
    // User
    const userProfileResponse = await fetch(`${baseAPI}/player/${user}`)
    userProfileData = await userProfileResponse.json()
    console.log(userProfileData)
    userProfile.src = userProfileData.avatar || '../Assets/chesscom-pawn.svg'

    //Opponent
    const opponentProfileResponse = await fetch(`${baseAPI}/player/${opponent.username}`)
    opponentProfileData = await opponentProfileResponse.json()
    opponentProfile.src = opponentProfileData.avatar || '../Assets/chesscom-pawn.svg'
}
function updateFlags(){
    userFlag.textContent = getCountryFlag(userProfileData.country)

    opponentFlag.textContent = getCountryFlag(opponentProfileData.country)
}
async function updatePlayersInfo(){
    updatePlayersName()
    await updateProfilePictures()
    updateFlags()
}
function getCountryFlag(countryURL) {
    const countryCode = countryURL.split("/").pop()
    return countryCode
        .toUpperCase()
        .replace(/./g, char =>
            String.fromCodePoint(127397 + char.charCodeAt(0))
        )

}
goToStartBtn.addEventListener('click', () => {
    moveCount = 0
    updateChessBoard()
})
goPreviousBtn.addEventListener('click', () => {
    if(moveCount > 0){
        moveCount--
        updateChessBoard()
    }
    
})
goNextBtn.addEventListener('click', () => {
    if(moveCount < game.positions.length){
        moveCount++
        updateChessBoard()
    }
})
goToEndBtn.addEventListener('click', () => {
    moveCount = (game.positions.length)
    updateChessBoard()
})
autoplayBtn.addEventListener('click', () => {
    if(!isAutoPlay){
        autoplayBtn.textContent = '⏸\uFE0E'
        autoplay = setInterval(() => {
        if(moveCount < game.positions.length){
            moveCount++
            updateChessBoard()
            isAutoPlay = true
        }
        else{
            clearInterval(autoplay)
            isAutoPlay = false
        }
    }, 1000)
    }
    else{
        autoplayBtn.textContent = '▶'
        clearInterval(autoplay)
        isAutoPlay = false
    }
});
[opponentUsername, opponentProfileDiv, userUsername, userProfileDiv].forEach((element) => {
    let tooltip
    element.addEventListener('mouseenter', () => {
        tooltip = document.createElement('div')
        const tooltipStyle = ['absolute', 'px-2','py-2','rounded-lg', 'text-center', 'bg-[hsl(0_0%_20%)]', 'text-[12px]', '-right-10', 'top-0', 'animate-fade-in']
        tooltip.classList.add(...tooltipStyle)
        tooltip.textContent = 'View Profile'
        element.append(tooltip)
    })
    element.addEventListener('mouseleave', () => {
        if(element.contains(tooltip)){
            element.removeChild(tooltip)
            tooltip = ''
        }
    })
});
[opponentProfile, opponentUsername].forEach((element) => {
    element.addEventListener('click', () => {
        window.location.href = `index.html?username=${opponent.username}`
    })
});
[userProfile, userUsername].forEach((element) => {
    element.addEventListener('click', () => {
        window.location.href = `index.html?username=${user}`
    })
})
playerExplorer.addEventListener('click',()=>{
    exploreOtherPlayers()
})
document.addEventListener('DOMContentLoaded', () => {
    generateRanksFiles()
    generateChessBoard()
    updateChessBoard()
    updatePlayersInfo()
    updateNotation()
})

function exploreOtherPlayers(){
    const searchBarStyle = ['absolute','text-center','text-[25px]','px-3','rounded-2xl','w-60', 'h-10', 'bg-[hsl(0_0%_1%)]',
        'placeholder:text-[hsl(0_0%_30%)]', 'text-[hsl(0_0%_90%)]','-bottom-10', 'left-0', 'z-100','focus:outline-none', 
        'focus:border-none']
    const searchBar = document.createElement('input')
    const form = document.createElement('form')

    searchBar.classList.add(...searchBarStyle)
    searchBar.placeholder = "Enter A Player's Username"
    
    form.addEventListener('submit', async (event) => {
        event.preventDefault()
        const playerExplored = searchBar.value.trim().toLowerCase()
        const response = await fetch(`${baseAPI}/player/${playerExplored}`)
        console.log(response)
        if(response.status === 200){
            window.location.href = `index.html?username=${playerExplored}`
        }
        else if(response.status === 404){
            searchBar.value = `${playerExplored} Not Found`
        }
        else if(response.status === 429){
            searchBar.value = `Too Many Requests`
        }
        else if(response.status === 410){
            searchBar.value = `Data is permanently unavailable`
        }
    })
    document.addEventListener('click', (event) =>{
        if(form.contains(searchBar) && !playerExplorer.contains(event.target)){
            form.removeChild(searchBar)
        }
    })
    playerExplorer.append(form)
    form.append(searchBar)
    searchBar.focus()   
}