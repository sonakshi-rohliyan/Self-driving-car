const canvas = document.getElementById("myCanvas");
canvas.width = 300;

const ctx = canvas.getContext("2d");
const road = new Road(canvas.width/2, canvas.width*0.9,3);
const lanecount = road.laneCount;
const car = new Car(road.getLaneCenter(Math.floor(lanecount/2)),100, 30,50,"KEYS");
const traffic = [
    new Car(road.getLaneCenter(1), -window.innerHeight,30,50,"DUMMY",2)
]


animate();
function animate(){
    for (let i = 0; i <traffic.length;i++){
        traffic[i].update(road.borders,[]);
    }
    car.update(road.borders,traffic);
    canvas.height = window.innerHeight;

    ctx.save();
    ctx.translate(0, -car.y + canvas.height*0.7); //moves the road instead of the car 

    road.draw(ctx);
    for (let i = 0; i <traffic.length;i++){
        traffic[i].draw(ctx,"red");
    }

    car.draw(ctx,"blue");
    ctx.restore();
    requestAnimationFrame(animate); //calls animate function again and again to create animation

}