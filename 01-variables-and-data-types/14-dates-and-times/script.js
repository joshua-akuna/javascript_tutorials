let d;
// Date represents a point in time
d = new Date()
d = d.toString()
// d = typeof d
d = new Date(2021, 6, 10, 12, 30, 0)

d = new Date('2021-07-10T12:30:00')
d = new Date('07/10/2021 12:30:00')
d = new Date('2022-07-10')
d = new Date('07-10-2022')

// Timestamps in miliseconds
d = Date.now()

d = new Date('07-10-2022')
// d = d.getTime()
d = d.valueOf()

d = new Date(1657407600000)

// Gets the time stamp in seconds
d = Math.floor(Date.now()/1000)
console.log(d)

d = Date.now()
console.log(d)