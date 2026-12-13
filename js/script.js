"use strict"

const iconMenu = document.querySelector('.menu__icon');
const menuBody = document.querySelector('.menu__body');

if (iconMenu) {
	iconMenu.addEventListener("click", function (e) {
		document.body.classList.toggle('_lock');
		iconMenu.classList.toggle('_active');
		menuBody.classList.toggle('_active');
	})
}

const menuLinks = document.querySelectorAll('.menu__link');
if (menuLinks.length > 0) {
	menuLinks.forEach(menuLink => {
		menuLink.addEventListener("click", function () {
			if (iconMenu.classList.contains ('_active')) {
				document.body.classList.remove('_lock');
				iconMenu.classList.remove('_active');
				menuBody.classList.remove('_active');
			}
		})
	})
}
//Попап-окна
const popupLinks = document.querySelectorAll('.popup-link');
const body = document.querySelector('body');
const lockPadding = document.querySelectorAll('.lock-padding')

let unlock = true;
const timeout = 500;

if (popupLinks.length > 0) {
	for(let index = 0; index < popupLinks.length; index++) {
		const popupLink = popupLinks[index];
		popupLink.addEventListener("click", function (e) {
			const popupName = popupLink.getAttribute('href').replace('#', '');
			const curentPopup = document.getElementById(popupName);
			popupOpen(curentPopup);
			e.preventDefault();
		} )
	}
}

const popupCloseIcon = document.querySelectorAll('.close-popup');
if (popupCloseIcon.length > 0) {
	for (let index = 0; index < popupCloseIcon.length; index++) {
		const el = popupCloseIcon[index];
		el.addEventListener('click', function (e) {
			popupClose(el.closest('.popup'));
			e.preventDefault();
		})
	}
}
function popupOpen(curentPopup) {
	if (curentPopup && unlock) {
		const popupActive = document.querySelector('.popup.open');
		if (popupActive) {
			popupClose(popupActive, false);
		} else {
			bodyLock();
		}
		curentPopup.classList.add('open');
		curentPopup.addEventListener("click", function(e) {
			if (!e.target.closest('.popup__content')) {
				popupClose(e.target.closest('.popup'));
			}
		})
	}
}

function popupClose(popupActive, doUnlock = true) {
	if (unlock) {
		popupActive.classList.remove('open');
		if (doUnlock) {
			bodyUnLock();
		}
	}
}

function bodyLock() {
	const lockPaddingValue = window.innerWidth - document.querySelector('.wrapper').offsetWidth + 'px';

	if(lockPadding.length > 0) {
		for (let index = 0; index < lockPadding.length; index++) {
			const el = lockPadding[index];
			el.style.paddingRight = lockPaddingValue;
		}
	}
	body.style.paddingRight = lockPaddingValue;
	body.classList.add('_lock');

	unlock = false;
	setTimeout(function() {
		unlock = true;
	}, timeout);
}

function bodyUnLock() {
	setTimeout(function() {
		if (lockPadding.length > 0) {
			for (let index = 0; index < lockPadding.length; index++) {
				const el = lockPadding[index];
				el.style.paddingRight = '0px';
			}
		}
		body.style.paddingRight = '0px';
		if (!iconMenu || !iconMenu.classList.contains('_active')) {
			body.classList.remove('_lock');
		}
	}, timeout);

	unlock = false;
	setTimeout(function() {
		unlock = true;
	}, timeout);
}

document.addEventListener('keydown', function(e) {
	if (e.which === 27) {
		const popupActive = document.querySelector('.popup.open');
		if (popupActive) {
				popupClose(popupActive);
		}
	}
});

// Валидация форм
const forms = document.querySelectorAll('.form');

if (forms.length > 0) {
	forms.forEach(form => {
		form.addEventListener('submit', formSend);

		const inputs = form.querySelectorAll('._req');
		inputs.forEach(input => {
			input.addEventListener('input', function (){
				formRemoveError(input);
				})
				if (input.getAttribute("type") === "checkbox") {
					input.addEventListener('change', function () {
						formRemoveError(input);
					})
				}
		})
	})
}

function formSend(e) {
			e.preventDefault();
			const currentForm = e.target;
			let error = formValidate(currentForm);

			if(error === 0) {
				// Имитация успешной отправки (пока нет бэкенда / PHP)
				alert('Форма успешно отправлена!')
				currentForm.reset();

				// Закрываем попап, если форма находилась внутри него
				const parentPopup = currentForm.closest('.popup');
				if (parentPopup) {
							popupClose(parentPopup);
				}
			}
}

function formValidate(form) {
			let error = 0;
			let formReq = form.querySelectorAll('._req');

			for (let index = 0; index < formReq.length; index++) {
				const input = formReq[index];
				formRemoveError(input);

				if (input.classList.contains('_email')) {
					if (emailTest(input)) {
						formAddError(input);
						error++;
					}
				} else if (input.classList.contains('_phone')) {
					if (phoneTest(input)) {
							formAddError(input);
							error++;
					}
				} else if (input.getAttribute("type") === "checkbox" && input.checked === false) {
					formAddError(input);
					error++;
				}else {
						if(input.value.trim() === '') {
							formAddError(input);
							error++;
						}
				}
			}
			return error;
}

function formAddError(input) {
			input.parentElement.classList.add('_error');
			input.classList.add('_error');
}

function formRemoveError(input) {
			input.parentElement.classList.remove('_error');
			input.classList.remove('_error');
}

// Проверка E-mail регулярным выражением
function emailTest(input) {
	return !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,8})+$/.test(input.value);
}

// Проверка телефона (должно быть от 10 до 15 цифр)
function phoneTest(input) {
			const digits = input.value.replace(/\D/g, '');
		return digits.length < 10 || digits.length > 15;
}

//Инициализация главного слайдера Swiper
const mainSlider = document.querySelector('.main-slider__body');

if (mainSlider) {
	new Swiper(mainSlider, {
				loop: true,
				speed: 600,
				spaceBetween: 30,
				autoHeight: true,
				keyboard: {
					enabled: true,
					onlyInViewport: true,
				},
				autoplay: {
					delay:4000,
					disableOnInteraction: false,
					pauseOnMouseEnter: true,
				},
				pagination: {
					el: '.main-slider__pagination',
					clickable: true,
				},
				navigation: {
					nextEl: '.main-slider__arrow_next',
					prevEl: '.main-slider__arrow_prev'
				},
	});
}
// Спойлеры и аккордеоны
const spollersArray = document.querySelectorAll('[data-spollers]');
if (spollersArray.length > 0) {
	// Получение обычных спойлеров
	const spollersRegular = Array.from(spollersArray).filter(function (item, index, self) {
		return !item.dataset.spollers.split(",")[0];
	});
	// Инициализация обычных спойлеров
	if (spollersRegular.length > 0) {
		initSpollers(spollersRegular);
	}
	// Получение спойлеров с медиа-запросами
	const spollersMedia = Array.from(spollersArray).filter(function (item, index, self) {
		return item.dataset.spollers.split(",")[0];
	});
	// Инициализация спойлеров с медиа-запросами
	if (spollersMedia.length > 0) {
		const breakpointsArray = [];
		spollersMedia.forEach(item => {
			const params = item.dataset.spollers;
			const breakpoint = {};
			const paramsArray = params.split(",");
			breakpoint.value = paramsArray[0];
			breakpoint.type = paramsArray[1] ? paramsArray[1].trim() : "max";
			breakpoint.item = item;
			breakpointsArray.push(breakpoint);
		});
// Получаем уникальные брейкпоинты
let mediaQueries = breakpointsArray.map(function (item) {
			return '(' + item.type + "-width:" + item.value + "px)," + item.value + ',' + item.type;
		});
mediaQueries = mediaQueries.filter(function (item, index, self) {
	return self.indexOf(item) === index;
});
//Работаем с каждым брейкпоинтам
mediaQueries.forEach(breakpoint => {
			const paramsArray = breakpoint.split(",");
			const mediaBreakpoint = paramsArray[1];
			const mediaType = paramsArray[2];
			const matchMedia = window.matchMedia(paramsArray[0]);
			//Объекты с нужными условиями
			const spollersArray = breakpointsArray.filter(function(item) {
				if (item.value === mediaBreakpoint && item.type === mediaType) {
					return true;
				}
			});
			//Событие
			matchMedia.addEventListener("change", function() {
				initSpollers(spollersArray, matchMedia);
			});
			initSpollers(spollersArray,matchMedia);
});
}
//Инициализация
function initSpollers(spollersArray, matchMedia = false) {
	spollersArray.forEach(spollersBlock => {
		spollersBlock = matchMedia ? spollersBlock.item : spollersBlock;
		if (matchMedia.matches || !matchMedia) {
			spollersBlock.classList.add('_init');
			initSpollerBody(spollersBlock);
			spollersBlock.addEventListener("click", setSpollerAction);
		} else {
			spollersBlock.classList.remove('_init');
			initSpollerBody(spollersBlock, false);
			spollersBlock.removeEventListener("click", setSpollerAction);
		}
	});
}
//Работа с контентом
function initSpollerBody(spollersBlock, hideSpollerBody = true) {
	const spollerTitles = spollersBlock.querySelectorAll('[data-spoller]');
	if (spollerTitles.length > 0) {
		spollerTitles.forEach(spollerTitle => {
			if (hideSpollerBody) {
						spollerTitle.removeAttribute('tabindex');
						if (!spollerTitle.classList.contains('_active')) {
							spollerTitle.nextElementSibling.hidden = true;
						}
					} else {
						spollerTitle.setAttribute('tabindex', '-1');
						spollerTitle.nextElementSibling.hidden = false;
					}
			});
		}
}

function setSpollerAction(e) {
	const el = e.target;
	if (el.hasAttribute('data-spoller') || el.closest('[data-spoller]')) {
		const spollerTitle = el.hasAttribute('data-spoller') ? el : el.closest('[data-spoller]');
		const spollersBlock = spollerTitle.closest('[data-spollers]');
		const oneSpoller = spollersBlock.hasAttribute('data-one-spoller') ? true : false;
		if (!spollersBlock.querySelectorAll('._slide').length) {
			if (oneSpoller && !spollerTitle.classList.contains('_active')) {
				hideSpollersBody(spollersBlock);
			}
			spollerTitle.classList.toggle('_active');
			_slideToggle(spollerTitle.nextElementSibling, 500);
		}
		e.preventDefault();
	}
}

function hideSpollersBody(spollersBlock) {
	const spollerActiveTitle = spollersBlock.querySelector('[data-spoller]._active');
	if (spollerActiveTitle) {
		spollerActiveTitle.classList.remove('_active');
		_slideUp(spollerActiveTitle.nextElementSibling, 500);
	}
}
}

let _slideUp = (target, duration = 500) => {
	if (!target.classList.contains('_slide')) {
		target.classList.add('_slide');
		target.style.transitionProperty = 'height, margin, padding';
		target.style.transitionDuration = duration + 'ms';
		target.style.height = target.offsetHeight + 'px';
		target.offsetHeight;
		target.style.overflow = 'hidden';
		target.style.height = 0;
		target.style.paddingTop = 0;
		target.style.paddingBottom = 0;
		target.style.marginTop = 0;
		target.style.marginBottom = 0;
		window.setTimeout(() => {
			target.hidden = true;
			target.style.removeProperty('height');
			target.style.removeProperty('padding-top');
			target.style.removeProperty('padding-bottom');
			target.style.removeProperty('margin-top');
			target.style.removeProperty('margin-bottom');
			target.style.removeProperty('overflow');
			target.style.removeProperty('transition-duration');
			target.style.removeProperty('transition-property');
			target.classList.remove('_slide');
		}, duration);
	}
}

let _slideDown = (target, duration = 500) => {
	if (!target.classList.contains('_slide')) {
		target.classList.add('_slide');
		if (target.hidden) {
			target.hidden = false;
		}
		let height = target.offsetHeight;
		target.style.overflow = 'hidden';
		target.style.height = 0;
		target.style.paddingTop = 0;
		target.style.paddingBottom = 0;
		target.style.marginTop = 0;
		target.style.marginBottom = 0;
		target.offsetHeight;
		target.style.transitionProperty = 'height, margin, padding';
		target.style.transitionDuration = duration + 'ms';
		target.style.height = height + 'px';
		target.style.removeProperty('padding-top');
		target.style.removeProperty('padding-bottom');
		target.style.removeProperty('margin-top');
		target.style.removeProperty('margin-bottom');
		window.setTimeout(() => {
			target.style.removeProperty('height');
			target.style.removeProperty('overflow');
			target.style.removeProperty('transition-duration');
			target.style.removeProperty('transition-property');
			target.classList.remove('_slide');
		}, duration);
	}
}
let _slideToggle = (target, duration = 500) => {
	if (target.hidden) {
		return _slideDown(target, duration);
	} else {
		return _slideUp(target, duration);
	}
}