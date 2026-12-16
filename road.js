class Road {
    constructor(x, width, laneCount){
        this.x = x;
        this.width = width;
        this.laneCount = laneCount;
        this.left = x - width/2;
        this.right = x + width/2;
        
        const infinity = 1000000;
        this.top = -infinity;
        this.bottom = infinity;

        const topLeft = {x:this.left, y:this.top};
        const topRight = {x:this.right, y:this.top};
        const bottomLeft = {x:this.left, y:this.bottom};
        const bottomRight = {x:this.right, y:this.bottom};

        this.borders = [
            [topLeft,bottomLeft],
            [topRight,bottomRight]
        ]
    }

    draw(ctx){
        ctx.lineWidth = 5;
        ctx.strokeStyle = "white";

        ctx
        for (let i = 1; i <= this.laneCount-1; i++) {
            const x = lerp(this.left, this.right, i/this.laneCount);
            ctx.setLineDash([20,20]); //20 pixels of line then 20 pixels empty
            ctx.beginPath();
            ctx.moveTo(x, this.top);
            ctx.lineTo(x, this.bottom);
            ctx.stroke();
        }
        
        ctx.setLineDash([]);
        this.borders.forEach(border => {
            ctx.beginPath();
            ctx.moveTo(border[0].x, border[0].y);
            ctx.lineTo(border[1].x, border[1].y);
            ctx.stroke();
        })
    }

    getLaneCenter(LaneIndex){
        const LaneWidth = this.width/this.laneCount;
        return this.left + LaneWidth/2 + Math.min(LaneIndex, this.laneCount-1)*LaneWidth;
    }

}