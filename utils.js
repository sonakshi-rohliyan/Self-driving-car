function lerp(A, B,t){
    return A + (B-A)*t;
}

function getIntersection(line1_start,line1_end,line2_start,line2_end){
    const tTop = (line2_end.x - line2_start.x)*(line1_start.y - line2_start.y) - (line2_end.y - line2_start.y)*(line1_start.x - line2_start.x);
    const uTop = (line2_start.y - line1_start.y)*(line1_start.x - line1_end.x) - (line2_start.x - line1_start.x)*(line1_start.y - line1_end.y);
    const bottom = (line2_end.y - line2_start.y)*(line1_end.x - line1_start.x) - (line2_end.x - line2_start.x)*(line1_end.y - line1_start.y);

    if (bottom != 0){
        const t = tTop/bottom;
        const u = uTop/bottom;
        if (t>=0 && t<=1 && u>=0 && u<=1){
            return {
                x: line1_start.x + t*(line1_end.x - line1_start.x),
                y: line1_start.y + t*(line1_end.y - line1_start.y),
                offset: t
            }
        }
    }
    return null;
}

function polysIntersect(poly1, poly2){
    for (let i =0; i <poly1.length; i++){
        for (let j = 0; j<poly2.length;j++){
            const touch = getIntersection(poly1[i],poly1[(i+1)%poly1.length],poly2[j],poly2[(j+1)%poly2.length]);
            if(touch){
                return true;
            }
        }
    }
    return false;
}