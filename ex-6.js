let height = undefined;

function checkNullishCoalescing(height) {
    return height ?? "Height is not defined"
}
let result = checkNullishCoalescing(height);

console.log(result); //  Result ควรจะได้ออกมาเป็น “Height is not defined”
