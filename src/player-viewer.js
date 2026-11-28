const userUsername = 'Mussvi313'
const params = new URLSearchParams(window.location.search)
const baseAPI = 'https://api.chess.com/pub'
let username = params.get('username') || sessionStorage.getItem('username') || userUsername
let pageNumber = 1
let gamesData
let filteredGamesData
let allRatedGames = []
let profileData
let statsData

// Display Elements
const linkToDashboard = document.getElementById('linkToDashboard')
const playerExplorer = document.getElementById('playerExplorer')

const profilePictureDisplay = document.getElementById('profilePictureDisplay')
const usernameDisplay = document.getElementById('usernameDisplay')
const countryDisplay = document.getElementById('countryDisplay')
const joinedDateDisplay = document.getElementById('joinedDateDisplay')
const chesscomLinkDisplay = document.getElementById('chesscomLinkDisplay')

const rapidRatingDisplay = document.getElementById('rapidRatingDisplay')
const blitzRatingDisplay = document.getElementById('blitzRatingDisplay')
const bulletRatingDisplay = document.getElementById('bulletRatingDisplay')

const gamesDiv = document.getElementById('gamesDiv')

const rapidDropdownBox = document.getElementById('rapidDropdownBox')
const rapidDropdownTitle = document.getElementById('rapidDropdownTitle')

const blitzDropdownBox = document.getElementById('blitzDropdownBox')
const blitzDropdownTitle = document.getElementById('blitzDropdownTitle')

// Charts
const rapidChartDisplay = document.getElementById('rapidChartDisplay')
const blitzChartDisplay = document.getElementById('blitzChartDisplay')

const overallWinRateChart = document.getElementById('overallWinRateChart')
const whiteWinRateChart = document.getElementById('whiteWinRateChart')
const blackWinRateChart = document.getElementById('blackWinRateChart')

// Chart Others Things

const overallWinPercentBigDisplay = document.getElementById('overallWinPercentBigDisplay')
const overallWinPercentDisplay = document.getElementById('overallWinPercentDisplay')
const overallLossPercentDisplay = document.getElementById('overallLossPercentDisplay')
const overallDrawPercentDisplay = document.getElementById('overallDrawPercentDisplay')

const whiteWinPercentBigDisplay = document.getElementById('whiteWinPercentBigDisplay')
const whiteWinPercentDisplay = document.getElementById('whiteWinPercentDisplay')
const whiteLossPercentDisplay = document.getElementById('whiteLossPercentDisplay')
const whiteDrawPercentDisplay = document.getElementById('whiteDrawPercentDisplay')

const blackWinPercentBigDisplay = document.getElementById('blackWinPercentBigDisplay')
const blackWinPercentDisplay = document.getElementById('blackWinPercentDisplay')
const blackLossPercentDisplay = document.getElementById('blackLossPercentDisplay')
const blackDrawPercentDisplay = document.getElementById('blackDrawPercentDisplay')

// Chart Labels
let isRapidChartMonthly = false
let isBlitzChartMonthly = false
let isRapidChart90Days = true
let isBlitzChart90Days = true
let isRapidChartAYear = false
let isBlitzChartAYear = false


let rapidLabels = []
let blitzLabels = []

let rapidChartMode = '90 days'
let blitzChartMode = '90 days'
// Dropdown
    
// Defining Charts
let rapidChart = new Chart(rapidChartDisplay, {
    type: 'line',
    data: {
        labels: [],
        datasets: [
            {
                label: 'Elo',
                data: [],
                pointRadius: 0,
                pointHoverRadius: 5,
                pointHitRadius: 10,
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                ticks:{
                    display:false
                }
            }
        },
        animation:{
            duration: 2000,
            easing: 'ease-out'
        },
        animations:{
            x: {
                duration: 0
            },
            y:{
                duration: 500,
                from: 100
            }
        },
        plugins: {

    tooltip: {
        callbacks: {
            title: function(context) {
                return context[0].label
            },
            label: function(context) {
                return `Elo: ${context.parsed.y}`
            }
        }
    }
}
    }
})
let blitzChart = new Chart(blitzChartDisplay, {
    type: 'line',
    data: {
        labels: [],
        datasets: [
            {
                label: 'Elo',
                data: [],
                pointRadius: 0,
                pointHoverRadius: 5,
                pointHitRadius: 10,
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                ticks:{
                    display:false
                }
            }
        },
        animation:{
            duration: 2000,
            easing: 'ease-out'
        },
        animations:{
            x: {
                duration: 0
            },
            y:{
                duration: 500,
                from: 100
            }
        },
        plugins: {
    tooltip: {
        callbacks: {
            title: function(context) {
                return context[0].label
            },
            label: function(context) {
                return `Elo: ${context.parsed.y}`
            }
        }
    }
}
    }
})
const overallChart = new Chart(overallWinRateChart, {
    type: 'doughnut',
    data:{
        labels: ['Win', 'Loss', 'Draw'],
        datasets: [
            {
                data: [],
            backgroundColor: [
                'oklch(72.3% 0.219 149.579)',
                '#ef4444',
                '#6b7280'
            ],
            borderWidth: 0,
            hoverOffset: 5
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
                position: 'bottom'
            }
        },
        cutout: '65%'
    }
})
const whiteChart = new Chart(whiteWinRateChart, {
    type: 'doughnut',
    data:{
        labels: ['Win', 'Loss', 'Draw'],
        datasets: [
            {
                data: [],
            backgroundColor: [
                'oklch(72.3% 0.219 149.579)',
                '#ef4444',
                '#6b7280'
            ],
            borderWidth: 0,
            hoverOffset: 5
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
                position: 'bottom'
            }
        },
        cutout: '65%'
    }
})
const blackChart = new Chart(blackWinRateChart, {
    type: 'doughnut',
    data:{
        labels: ['Win', 'Loss', 'Draw'],
        datasets: [
            {
                data: [],
            backgroundColor: [
                'oklch(72.3% 0.219 149.579)',
                '#ef4444',
                '#6b7280'
            ],
            borderWidth: 0,
            hoverOffset: 5
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
                position: 'bottom'
            }
        },
        cutout: '65%'
    }
})
// Display Buttons
const allGamesBtn = document.getElementById('allGamesBtn')
const rapidGamesBtn = document.getElementById('rapidGamesBtn')
const blitzGamesBtn = document.getElementById('blitzGamesBtn')
const bulletGamesBtn = document.getElementById('bulletGamesBtn')
const filterBtns = [allGamesBtn, rapidGamesBtn, blitzGamesBtn, bulletGamesBtn]

const prevPageBtn = document.getElementById('prevPageBtn')
const firstPageBtn = document.getElementById('firstPageBtn')
const secondPageBtn = document.getElementById('secondPageBtn')
const thirdPageBtn = document.getElementById('thirdPageBtn')
const nextPageBtn = document.getElementById('nextPageBtn')
const paginationButtons = [prevPageBtn, firstPageBtn ,secondPageBtn ,thirdPageBtn ,nextPageBtn]

// Dynamically Generated Element's Style
const gameDivStyle = ['flex', 'justify-between','items-center', 'mx-5', 'flex-wrap','rounded-2xl', 'hover:cursor-pointer', 'relative']
const opponentInfoDivStyle = ['flex', 'gap-3', 'items-center', 'justify-center']
const gameResultDivStyleWin = ['select-none', 'bg-green-500/30' ,'h-4', 'rounded-lg', 'w-6' ,'text-green-500/80','border' ,'border-green-500/50' ,'text-[12px]' ,'flex' ,'items-center' ,'justify-center']
const gameResultDivStyleLoss = ['select-none', 'bg-red-500/30' ,'h-4', 'rounded-lg', 'w-6' ,'text-red-500/80','border' ,'border-red-500/50' ,'text-[12px]' ,'flex' ,'items-center' ,'justify-center']
const gameResultDivStyleDraw = ['select-none', 'bg-gray-500/30' ,'h-4', 'rounded-lg', 'w-6' ,'text-gray-400','border' ,'border-gray-400/50' ,'text-[12px]' ,'flex' ,'items-center' ,'justify-center']
const opponentInfolinkStyle = ['flex', 'gap-1', 'hover:cursor-pointer', 'relative']
const opponentNameStyle = ['select-none', 'text-white/90' ,'text-sm']
const opponentRatingStyle = ['select-none', 'text-[#9C9C9C]' ,'font-light' ,'text-sm']
const gameInfoDivStyle = ['flex' ,'gap-4']
const gameTypeIconStyle = ['select-none', 'w-5' ,'h-5' ]
const gameDateDivStyle = ['flex', 'gap-2', 'w-40', 'justify-center']
const gameTimeControlStyle = ['select-none', 'text-[#9C9C9C]' ,'font-light' ,'text-sm']
const gameDateStyle = ['select-none', 'text-[#9C9C9C]' ,'font-light'  ,'text-sm']


const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
let isAllGamesSelected = true
let isRapidGamesSelected = false
let isBlitzGamesSelected = false
let isBulletGamesSelected = false


linkToDashboard.addEventListener('click', () => {
    if(!(username.toLowerCase() === userUsername.toLowerCase())){
        username = userUsername
        sessionStorage.removeItem('username')
        refreshDashboard()
    }
})
async function fetchData(){
    try {
    const profileResponse = await fetch(`${baseAPI}/player/${username}`)
    profileData = await profileResponse.json()
    console.log(profileData)
    const statsResponse = await fetch(`${baseAPI}/player/${username}/stats`)
    statsData = await statsResponse.json()
    console.log(statsData)
    const archivesResponse = await fetch(`${baseAPI}/player/${username}/games/archives`)
    const archivesData = await archivesResponse.json()
    const archivePromises = archivesData.archives.map(async (archive) => {
        console.log(archive)
        const archiveResponse = await fetch(archive)
        const archiveData = await archiveResponse.json()
        return archiveData.games
    })
    gamesData = ((await (Promise.all(archivePromises))).flat()).reverse().filter(game => game)
    console.log(gamesData)
} catch (error) {
    console.error(error)
    return
}
}
async function refreshDashboard(){
    gamesDiv.innerHTML = ''
    rapidRatingDisplay.textContent = ''
    blitzRatingDisplay.textContent = ''
    bulletRatingDisplay.textContent = ''

    await fetchData()
    allRatedGames = gamesData.filter((game) => {
        return game
    }).filter((game) => {
        if(game.rated === true || game.rated === false){
            const isRated = game.rated
            return isRated
        }
        else{
            return false
        }
        
    })
    loadDashboard()
}
function findWinRate(color){
    const drawResults = ['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient']
    const lossResults = ['checkmated','timeout','resigned','lose','abandoned','kingofthehill','threecheck','bughousepartnerlose']
    let overallWinrate = 0
    let overallDrawrate = 0
    let overallLossrate = 0

    let whiteWinrate = 0
    let whiteDrawrate = 0
    let whiteLossrate = 0
    
    let blackWinrate = 0
    let blackDrawrate = 0
    let blackLossrate = 0
    
    // Finding The Winrate
    allRatedGames.forEach((game) => {
        const isWhite = game.white.username.toLowerCase() === username.toLowerCase()
        const gameResult = isWhite ? game.white.result : game.black.result
        if (gameResult === 'win'){
            overallWinrate++ 
            if(isWhite){
                whiteWinrate++
            }
            else{
                blackWinrate++
            }
        }
        else if(drawResults.includes(gameResult)){
            overallDrawrate++
            if(isWhite){
                whiteDrawrate++
            }
            else{
                blackDrawrate++
            }
        }
        else if (lossResults.includes(gameResult)){
            overallLossrate++
            if(isWhite){
                whiteLossrate++
            }
            else{
                blackLossrate++
            }
        }
    })
        // Finding Winrate Percent
        const allGames = overallWinrate + overallDrawrate + overallLossrate
        const allWhiteGames = whiteWinrate + whiteDrawrate + whiteLossrate
        const allBlackGames = blackWinrate + blackDrawrate + blackLossrate
        const overallWinratePercent = `${((overallWinrate / allGames) * 100).toFixed(1)}%`
        const overallDrawratePercent = `${((overallDrawrate / allGames) * 100).toFixed(1)}%`
        const overallLossratePercent = `${((overallLossrate / allGames) * 100).toFixed(1)}%`

        const whiteWinratePercent = `${((whiteWinrate / allWhiteGames) * 100).toFixed(1)}%`
        const whiteDrawratePercent = `${((whiteDrawrate / allWhiteGames) * 100).toFixed(1)}%`
        const whiteLossratePercent = `${((whiteLossrate / allWhiteGames) * 100).toFixed(1)}%`
        
        const blackWinratePercent = `${((blackWinrate / allBlackGames) * 100).toFixed(1)}%`
        const blackDrawratePercent = `${((blackDrawrate / allBlackGames) * 100).toFixed(1)}%`
        const blackLossratePercent = `${((blackLossrate / allBlackGames) * 100).toFixed(1)}%`

        // Asigning Winrate Percents
        overallWinPercentBigDisplay.textContent = overallWinratePercent
        overallWinPercentDisplay.textContent = overallWinratePercent
        overallLossPercentDisplay.textContent = overallLossratePercent
        overallDrawPercentDisplay.textContent = overallDrawratePercent

        whiteWinPercentBigDisplay.textContent = whiteWinratePercent
        whiteWinPercentDisplay.textContent = whiteWinratePercent
        whiteLossPercentDisplay.textContent = whiteLossratePercent
        whiteDrawPercentDisplay.textContent = whiteDrawratePercent

        blackWinPercentBigDisplay.textContent = blackWinratePercent
        blackWinPercentDisplay.textContent = blackWinratePercent
        blackLossPercentDisplay.textContent = blackLossratePercent
        blackDrawPercentDisplay.textContent = blackDrawratePercent

    switch(color){
        case 'white&black':
            return [overallWinrate, overallLossrate, overallDrawrate]
        case 'white':
            return [whiteWinrate, whiteLossrate, whiteDrawrate]
        case 'black':
            return [blackWinrate, blackLossrate, blackDrawrate]
    }
}
function loadDashboard(){

    // The Player Card Info At Top
    usernameDisplay.textContent = profileData.username.charAt(0).toUpperCase() + profileData.username.slice(1)
    profilePictureDisplay.src = profileData.avatar || 'Assets/chesscom-pawn.svg'
    countryDisplay.textContent = getCountryFlag(profileData.country)
    console.log(profileData)

    let joinedDate = new Date(profileData.joined * 1000)
    
    joinedDateDisplay.textContent = `Joined ${months[joinedDate.getMonth()]} ${joinedDate.getDate()}, ${joinedDate.getFullYear()}`
    chesscomLinkDisplay.href = profileData.url

    // Rating Cards
    rapidRatingDisplay.textContent = statsData.chess_rapid ? statsData.chess_rapid.last.rating : 'N/A'
    blitzRatingDisplay.textContent = statsData.chess_blitz ? statsData.chess_blitz.last.rating : 'N/A'
    bulletRatingDisplay.textContent = statsData.chess_bullet ? statsData.chess_bullet.last.rating : 'N/A'
    // Managing Charts
    updateRapidChart()
    updateBlitzChart()
    updateWinrateCharts()

    // Game Archive 
    updateGamesDiv()
}

function updateGamesDiv(){
    // Recent Games Div
    if(isAllGamesSelected){
        filteredGamesData = gamesData
    }
    else if(isRapidGamesSelected){
        filteredGamesData = gamesData.filter(getRapidGames)
    }
    else if(isBlitzGamesSelected){
        filteredGamesData = gamesData.filter(getBlitzGames)
    }
    else if(isBulletGamesSelected){
        filteredGamesData = gamesData.filter(getBulletGames)
    }

    // Making The Game Div Games
    let startIndex = (pageNumber - 1) * 22
    let endIndex = startIndex + 22
    for (let i = startIndex ;i < endIndex; i++){
        let opponent
        const game = filteredGamesData[i]
        // Creating The Game Div Elements
        const gameDiv = document.createElement('div')
        const opponentInfoDiv = document.createElement('div')
        const gameResultDiv = document.createElement('div')
        const opponentInfolink = document.createElement('div')
        const opponentName = document.createElement('p')
        const opponentRating = document.createElement('p')
        const gameInfoDiv = document.createElement('div')
        const gameTypeIcon = document.createElement('img')
        const gameDateDiv = document.createElement('div')
        const gameTimeControl = document.createElement('p')
        const gameDate = document.createElement('p')

        // Styling Them
        gameDiv.classList.add(...gameDivStyle)
        opponentInfoDiv.classList.add(...opponentInfoDivStyle)
        opponentInfolink.classList.add(...opponentInfolinkStyle)
        opponentName.classList.add(...opponentNameStyle)
        opponentRating.classList.add(...opponentRatingStyle)
        gameInfoDiv.classList.add(...gameInfoDivStyle)
        gameTypeIcon.classList.add(...gameTypeIconStyle)
        gameDateDiv.classList.add(...gameDateDivStyle)
        gameTimeControl.classList.add(...gameTimeControlStyle)
        gameDate.classList.add(...gameDateStyle)

        // Add Properties
        gameDiv.addEventListener('click', (event) => {
            if(!opponentInfoDiv.contains(event.target)){
                sessionStorage.setItem('game', JSON.stringify(game))
                window.location.href = `game-viewer.html?user=${username}`
            }
        })
        getGameResultDivInfo(gameResultDiv, game)
        if(game.black.username.toLowerCase() === username.toLowerCase()){
            opponent = game.white
            }
        else{
            opponent = game.black
            }
        opponentInfolink.addEventListener('click', () =>{
            username = opponent.username
            console.log(username)
            sessionStorage.setItem('username', username)
            refreshDashboard()
        })

        opponentName.textContent = opponent.username
        opponentRating.textContent = opponent.rating
        gameTypeIcon.src = getGameTypeIcon(game.time_class)
        gameTypeIcon.draggable = false
        gameTimeControl.textContent = formatTimeControl(game.time_control)
        gameDate.textContent = getGameDate(game.end_time * 1000)

        let gameDivTooltip
        gameDiv.addEventListener('mouseenter', (event) => {
            gameDivTooltip = document.createElement('div')
            const tooltipStyle = ['absolute', 'px-2','py-2','rounded-lg', 'text-center', 'bg-[hsl(0_0%_30%)]', 'text-white/90',  'text-[14px]', '-right-10', 'top-0', 'animate-fade-in']
            gameDivTooltip.classList.add(...tooltipStyle)
            if(!opponentInfolink.contains(event.target)){
                gameDivTooltip.textContent = 'View Game'
                gameDiv.append(gameDivTooltip)
            }
        })
        gameDiv.addEventListener('mouseleave', () => {
            if(gameDiv.contains(gameDivTooltip)){
                gameDiv.removeChild(gameDivTooltip)
                tooltip = ''
            }
        })

        let opponentInfolinkTooltip
        opponentInfolink.addEventListener('mouseenter', (event) => {
            if(gameDiv.contains(gameDivTooltip)){
                gameDiv.removeChild(gameDivTooltip)
                gameDivTooltip = ''
            }
            opponentInfolinkTooltip = document.createElement('div')
            const tooltipStyle = ['absolute', 'px-1.5','py-1.5','rounded-lg', 'text-center', 'bg-[hsl(0_0%_40%)]', 'text-white/90',  'text-[12px]', '-translate-x-1/2', 'left-1/2', 'top-full','whitespace-nowrap', 'animate-fade-in']
            opponentInfolinkTooltip.classList.add(...tooltipStyle)
            opponentInfolinkTooltip.textContent = 'View Profile'
            opponentInfolink.append(opponentInfolinkTooltip)
        })
        opponentInfolink.addEventListener('mouseleave', () => {
            if(opponentInfolink.contains(opponentInfolinkTooltip)){
                opponentInfolink.removeChild(opponentInfolinkTooltip)
                opponentInfolinkTooltip = ''
            }
        })
        // Append To DOM
        gamesDiv.append(gameDiv)
        gameDiv.append(opponentInfoDiv)
        opponentInfoDiv.append(gameResultDiv)
        opponentInfoDiv.append(opponentInfolink)
        opponentInfolink.append(opponentName)
        opponentInfolink.append(opponentRating)
        gameDiv.append(gameInfoDiv)
        gameInfoDiv.append(gameTypeIcon)
        gameInfoDiv.append(gameDateDiv)
        gameDateDiv.append(gameTimeControl)
        gameDateDiv.append(gameDate)
    }
}
function updateWinrateCharts(){
    // Updating The Charts
    overallChart.data.datasets[0].data = findWinRate('white&black')
    overallChart.update()
    whiteChart.data.datasets[0].data = findWinRate('white')
    whiteChart.update()
    blackChart.data.datasets[0].data = findWinRate('black')
    blackChart.update()
}
function getRapidGamesForChart(){
    let chartDateRange
    let dataNumber
    switch(true){
        case isRapidChartMonthly:
            chartDateRange = (1000 * 60 * 60 * 24 * 30)
            dataNumber = 30
            break
        case isRapidChart90Days:
            chartDateRange = (1000 * 60 * 60 * 24 * 90)
            dataNumber = 90
            break
        case isRapidChartAYear:
            chartDateRange = (1000 * 60 * 60 * 24 * 360)
            dataNumber = 360
            break
    }
    const gamesForChart = gamesData.filter(game => game).filter((game) =>{
        const rangeOfChart = new Date() - chartDateRange
        return (((game.end_time * 1000) > rangeOfChart) && game.time_class === 'rapid'
         && game.rated
        && game.rules === 'chess')
    })
    console.log(gamesForChart)
    const ratedGames = gamesData.filter(game => game).filter((game) => {
        const isRated = game.rated
        const isRapid = game.time_class === 'rapid'
        return (isRated && isRapid)
    })
    console.log(gamesForChart)
    const today = new Date()
    const dailyGamesRating = []
    let lastKnownRating
    rapidLabels = []
    for(let i = dataNumber - 1; i >= 0; i--){
        const date = new Date()
        date.setDate(today.getDate() - i)
        const dateKey = date.toISOString().split('T')[0]
        rapidLabels.push(dateKey)
        const gamesForThatDate = gamesForChart.filter((element) => findGamesForEachDay(element, dateKey))
        const lastGame = gamesForThatDate.at(0)
        if(lastGame){
            lastKnownRating = lastGame.black.username.toLowerCase() === username.toLowerCase() ? 
            lastGame.black.rating : 
            lastGame.white.rating
            || ''
        }
        if(lastKnownRating){
            dailyGamesRating.push(lastKnownRating)
        }
        else{
            // This finds the first game before 90 days ago
            const gameIndex = (ratedGames.indexOf(gamesForChart.at(-1))) + 1
            const lastGame = ratedGames[gameIndex]
            if(lastGame){
                const lastGameRating = lastGame.black.username.toLowerCase() === username.toLowerCase() ? 
                lastGame.black.rating : 
                lastGame.white.rating
                || ''
                dailyGamesRating.push(lastGameRating)
            }
            else{
                dailyGamesRating.push(0)
            }
        }
        
    }
    function findGamesForEachDay(element, dataKey){
        const dateOfGame = (new Date(element.end_time * 1000)).toISOString().split('T')[0]
        const isForThatDay = dateOfGame === dataKey
        return isForThatDay
    }
    console.log(dailyGamesRating)

    return dailyGamesRating
}
function getBlitzGamesForChart(){ 
    let chartDateRange
    let dataNumber
    switch(true){
        case isBlitzChartMonthly:
            chartDateRange = (1000 * 60 * 60 * 24 * 30)
            dataNumber = 30
            break
        case isBlitzChart90Days:
            chartDateRange = (1000 * 60 * 60 * 24 * 90)
            dataNumber = 90
            break
        case isBlitzChartAYear:
            chartDateRange = (1000 * 60 * 60 * 24 * 360)
            dataNumber = 360
            break
    }
    const gamesForChart = gamesData.filter((game) =>{
        const rangeOfChart = new Date() - chartDateRange
        return (((game.end_time * 1000) > rangeOfChart) && game.time_class === 'blitz' 
        && game.rated && game.rules === 'chess')
    })
    const ratedGames = gamesData.filter((game) => {
        const isRated = game.rated
        const isBlitz = game.time_class === 'blitz'
        return (isRated && isBlitz)
    })
    console.log(gamesForChart)
    const today = new Date()
    const dailyGamesRating = []
    let lastKnownRating
    blitzLabels = []
    for(let i = dataNumber - 1; i >= 0; i--){
        const date = new Date()
        date.setDate(today.getDate() - i)
        const dateKey = date.toISOString().split('T')[0]
        blitzLabels.push(dateKey)
        const gamesForThatDate = gamesForChart.filter((element) => findGamesForEachDay(element, dateKey))
        const lastGame = gamesForThatDate.at(0)
        
        if(lastGame){
            lastKnownRating = lastGame.black.username.toLowerCase() === username.toLowerCase() ? 
            lastGame.black.rating : 
            lastGame.white.rating
            || ''
        }
        if(lastKnownRating){
            dailyGamesRating.push(lastKnownRating)
        }
        else{
            // This finds the first game before 90 days ago
            const gameIndex = (ratedGames.indexOf(gamesForChart.at(-1))) + 1
            const lastGame = ratedGames[gameIndex]
            if(lastGame){
                const lastGameRating = lastGame.black.username.toLowerCase() === username.toLowerCase() ? 
                lastGame.black.rating : 
                lastGame.white.rating
                || ''
                dailyGamesRating.push(lastGameRating)
            }
            else{
                dailyGamesRating.push(0)
            }
        }
        
    }
    function findGamesForEachDay(element, dataKey){
        const dateOfGame = (new Date(element.end_time * 1000)).toISOString().split('T')[0]
        const isForThatDay = dateOfGame === dataKey
        return isForThatDay
    }
    console.log(dailyGamesRating)

    return dailyGamesRating
}
function updateRapidChart(){
    // Formating Labels
    rapidChart.data.datasets[0].data = getRapidGamesForChart()
    const formatedLabels = rapidLabels.map((label) => {
        const splitedLabel = label.split('-')
        return (`${months[(Number(splitedLabel[1])) - 1]} ${splitedLabel[2]} ${splitedLabel[0]}`)
    })
    // Updating The Chart
    rapidChart.data.labels = formatedLabels
    rapidChart.update()
    console.log(rapidLabels)
}
function updateBlitzChart(){
    // Formating Labels
    blitzChart.data.datasets[0].data = getBlitzGamesForChart()
    const formatedLabels = blitzLabels.map((label) => {
        const splitedLabel = label.split('-')
        return (`${months[(Number(splitedLabel[1])) - 1]} ${splitedLabel[2]} ${splitedLabel[0]}`)
    })
    // Updating The Chart
    blitzChart.data.labels = formatedLabels
    blitzChart.update()
    console.log(blitzLabels)
}
function getRapidGames(element){
    return(element.time_class === 'rapid')
}
function getBlitzGames(element){
    return(element.time_class === 'blitz')
}
function getBulletGames(element){
    return(element.time_class === 'bullet')
}
function updatePaginationBtns(){
    firstPageBtn.textContent = pageNumber - 1
    secondPageBtn.textContent = pageNumber
    thirdPageBtn.textContent = pageNumber + 1
    if(pageNumber === 1){
        firstPageBtn.textContent = 1
        secondPageBtn.textContent = 2
        thirdPageBtn.textContent = 3
        console.log(5)
    }
    paginationButtons.forEach(paginationButton => {
        paginationButton.classList.remove('bg-white/15')
        if(paginationButton.classList.contains('numberPageBtns') && pageNumber === Number(paginationButton.textContent)){
            paginationButton.classList.add('bg-white/15')
        }
        else{
            paginationButton.classList.add('bg-white/6')
        }
    })
}
function getGameDate(time){
    time = new Date(time)
    return (`${months[time.getMonth()]} ${time.getDate()}, ${time.getFullYear()}`)
}
function getGameResultDivInfo(gameResultDiv, game){
    if((game.black.result === 'win' && game.black.username.toLowerCase() === username.toLowerCase())
        || (game.white.result === 'win' && game.white.username.toLowerCase() === username.toLowerCase())){
        gameResultDiv.textContent = 'W'
        gameResultDiv.classList.add(...gameResultDivStyleWin)
    }
    else if ((game.black.result === 'agreed') || (game.black.result === 'repetition') ||
            (game.black.result === 'stalemate') || (game.black.result === 'insufficient') ||
            (game.black.result === '50move') ||(game.black.result === 'timevsinsufficient')){
        gameResultDiv.textContent = 'D'
        gameResultDiv.classList.add(...gameResultDivStyleDraw)
    }
    else{
        gameResultDiv.textContent = 'L'
        gameResultDiv.classList.add(...gameResultDivStyleLoss)
    }
}
function getGameTypeIcon(timeClass){
    switch(timeClass){
    case 'rapid':
        return 'Assets/rapid1.png'
    case 'blitz':
        return 'Assets/blitz1.png'
    case 'bullet':
        return 'Assets/bullet1.png'
    default:
        return 'Assets/chesscom-pawn.svg'
    }
}   
function formatTimeControl(timeControl){
    if (timeControl){
        if(timeControl.includes('+')){
        const [gameTime, increment] = timeControl.split('+')
        timeControl = `${Number(gameTime) / 60} Min + ${increment}`
        return timeControl
        }
        else{
        return (Number(timeControl) / 60 + ' Min')
        }
    }
    else{
        return ''
    }

}
function getCountryFlag(countryURL) {
    const countryCode = countryURL.split("/").pop()
    return countryCode
        .toUpperCase()
        .replace(/./g, char =>
            String.fromCodePoint(127397 + char.charCodeAt(0))
        )

}
document.addEventListener('DOMContentLoaded', () => {
    refreshDashboard()
})
paginationButtons.forEach((paginationButton) => {
    paginationButton.addEventListener('click', () => {
        if (paginationButton.textContent === '<' && pageNumber !== 1){
            pageNumber--
            gamesDiv.innerHTML = ''
            updatePaginationBtns()
            updateGamesDiv()
            console.log('1')
        }
        else if(paginationButton.classList.contains('numberPageBtns')){
            const chosenPage = Number(paginationButton.textContent)
            if(chosenPage !== pageNumber){
                pageNumber = chosenPage
                updatePaginationBtns()
                gamesDiv.innerHTML = ''
                updateGamesDiv()
                console.log('2')
            }
        }
        else if(paginationButton.textContent === '>'){
            pageNumber++
            gamesDiv.innerHTML = ''
            updatePaginationBtns()
            updateGamesDiv()
            console.log('3')
        }
    })
})
filterBtns.forEach((filterBtn) =>{
    filterBtn.addEventListener('click', () =>{
        [isAllGamesSelected, isRapidGamesSelected, isBlitzGamesSelected, isBulletGamesSelected] = [false,false,false,false]
        switch(filterBtn.id) {
            case 'allGamesBtn':
                isAllGamesSelected = true
                break
            case 'rapidGamesBtn':
                isRapidGamesSelected = true
                break
            case 'blitzGamesBtn':
                isBlitzGamesSelected = true
                break
            case 'bulletGamesBtn':
                isBulletGamesSelected = true
                break
            
        }
        pageNumber = 1
        updatePaginationBtns()
        gamesDiv.innerHTML = ''
        updateGamesDiv()
    })
})
rapidDropdownBox.addEventListener(('click'), () =>{
    switch(rapidChartMode){
        case '90 days':
            rapidChartMode = '30 days'
            rapidDropdownTitle.textContent = '30 days';
            [isRapidChartAYear, isRapidChart90Days, isRapidChartMonthly] = [false,false,false]
            isRapidChartMonthly = true
            updateRapidChart()
            break
        case '30 days':
            rapidChartMode = '365 days'
            rapidDropdownTitle.textContent = '365 days';
            [isRapidChartAYear, isRapidChart90Days, isRapidChartMonthly] = [false,false,false]
            isRapidChartAYear = true
            updateRapidChart()
            break
        case '365 days':
            rapidChartMode = '90 days'
            rapidDropdownTitle.textContent = '90 days';
            [isRapidChartAYear, isRapidChart90Days, isRapidChartMonthly] = [false,false,false]
            isRapidChart90Days = true
            updateRapidChart()
            break
    }
})
blitzDropdownBox.addEventListener(('click'), () =>{
    switch(blitzChartMode){
        case '90 days':
            blitzChartMode = '30 days'
            blitzDropdownTitle.textContent = '30 days';
            [isBlitzChartAYear, isBlitzChart90Days, isBlitzChartMonthly] = [false,false,false]
            isBlitzChartMonthly = true
            updateBlitzChart()
            break
        case '30 days':
            blitzChartMode = '365 days'
            blitzDropdownTitle.textContent = '365 days';
            [isBlitzChartAYear, isBlitzChart90Days, isBlitzChartMonthly] = [false,false,false]
            isBlitzChartAYear = true
            updateBlitzChart()
            break
        case '365 days':
            blitzChartMode = '90 days'
            blitzDropdownTitle.textContent = '90 days';
            [isBlitzChartAYear, isBlitzChart90Days, isBlitzChartMonthly] = [false,false,false]
            isBlitzChart90Days = true
            updateBlitzChart()
            break
    }
})
playerExplorer.addEventListener('click', () => {
    exploreOtherPlayers()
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
            username = playerExplored
            sessionStorage.setItem('username', playerExplored)
            refreshDashboard()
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
    playerExplorer.append(form)
    form.append(searchBar)
    searchBar.focus()   
}