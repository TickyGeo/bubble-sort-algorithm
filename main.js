data = [5, 1, 4, 3, 2, 10, 8];

let x;

function bubble_sort() {
    swapped = true;
    while (swapped) {
        swapped = false;
        for (let i = 0; i < data.length - 1; i++) {
            x = data[i];
            if (data[i] > data[i + 1]) {
                data[i] = data[i + 1];
                data[i + 1] = x;
                swapped = true;
            };
        };
    };
    console.log(data);
}


bubble_sort();

