document.addEventListener('DOMContentLoaded', function() {
    // Карта для сопоставления слагов и названий городов.
    // Если вы добавите новые города в админке, обязательно обновите эту карту.
    const cityMap = {
        'almaty': 'Алматы',
        'astana': 'Астана'
        // 'slug-нового-города': 'Название Нового Города'
    };

    // Получаем параметр 'city' из URL
    const urlParams = new URLSearchParams(window.location.search);
    const citySlug = urlParams.get('city');

    // Находим нужный элемент по классу. Он содержит название города в меню.
    const cityElement = document.querySelector('.e-n-menu-title-text');

    // Если элемент найден и в URL есть параметр города
    if (cityElement && citySlug) {
        // Проверяем, есть ли город в нашей карте. Если да, меняем текст.
        if (cityMap[citySlug]) {
            cityElement.textContent = cityMap[citySlug];
        }
    }
});