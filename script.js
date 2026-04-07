const strat = [[0, 3], [12, 15], 26, [32, 35]];
const split = [0, 3];
const numb = 26;
const bets = [[0, 1], [0, 2], [0, 3], 0, 1, 2, 3, [1, 2], [2, 3], 26];

/*
for (const num of strat) {
    if (num.length != split.length) {
        console.log(false);
        
    }

    if (num === typeof 'number') {
        if (num == number) {
            console.log(true);
            
        }
    }

    if (num == typeof 'object') {
        for (let i = 0; i < num.length; i++) {
            if (split[i] == num[i]) {
                console.log(`${split[i]} == ${num[i]}`);
                
            }
            
        }
    }
    
}
*/

/*
for (const bet of bets) {
    // console.log(bet);

    for (const num of strat) {
        if (num === typeof 'number') {
            if (num == number) {
                console.log(true);
            }
        }
        
        if (num == typeof 'object') {
            for (let i = 0; i < bet.length; i++) {
                if (num[i] == bet[i]) {
                    console.log(`${num[i]} == ${bet[i]}`);
                    
                }
                
            }
        }
        
    }
    
}
*/

/*
for (const num of strat) {
    console.log(typeof num);
    if (num === typeof 'number') {
        console.log(num + '= number');
        
    }
    
    if (num == typeof 'object') {
        for (let i = 0; i < bets.length; i++) {
            if (num[i] == bets[i]) {
                console.log(`${num[i]} == ${bet[i]}`);
                
            }
            
        }
    }
    
}
*/

for (const bet of bets) {
    if (bet.length > 1) {
        for (const num of bet) {
            console.log(num);
            for (const stratNum of strat) {
                if (stratNum.length > 1) {
                    for (const z of stratNum) {
                        if (num == z) {
                            
                            console.log('ok');
                            
                            
                        }
                    }
                }
                
            }
            
        }
        
    } else {
        for (const stratNum of strat) {
            if (stratNum == bet) {
                console.log(`${stratNum} == ${bet}`);
                
            }
        }
        
    }
    
}