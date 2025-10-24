// بيانات المقاطعات والمواقع مع إحداثيات دقيقة
const districtsData = [
    {
        id: 1,
        name: "زرالدة",
        coordinates: [36.7167, 2.9333],
        municipalities: [
            { 
                name: "زرالدة", 
                locations: ["📍 حي 1000 مسكن"],
                coordinates: [36.7167, 2.9333]
            },
            { 
                name: "اسطاوالي", 
                locations: ["📍 حي 545 مسكن ميموزة"],
                coordinates: [36.7200, 2.9300]
            },
            { 
                name: "سويدانية", 
                locations: ["📍 حي 1800 مسكن", "📍 حي 780 مسكن عدل"],
                coordinates: [36.7100, 2.9400]
            }
        ],
        stats: {
            municipalities: 3,
            locations: 4
        }
    },
    {
        id: 2,
        name: "بئرتوتة",
        coordinates: [36.6500, 3.0500],
        municipalities: [
            { 
                name: "بئرتوتة", 
                locations: ["📍 حي 1680 مسكن بجانب ملحقة ميسوري"],
                coordinates: [36.6500, 3.0500]
            },
            { 
                name: "تسالة المرجة", 
                locations: ["📍 حي 1310 مسكن امام المعهد"],
                coordinates: [36.6550, 3.0550]
            },
            { 
                name: "ولاد شبل", 
                locations: ["📍 حي 3216 مسكن - Îlot 14"],
                coordinates: [36.6450, 3.0450]
            }
        ],
        stats: {
            municipalities: 3,
            locations: 3
        }
    },
    {
        id: 3,
        name: "رويبة",
        coordinates: [36.7333, 3.2833],
        municipalities: [
            { 
                name: "رويبة", 
                locations: ["📍 حي الصواشات 1540 مسكن"],
                coordinates: [36.7333, 3.2833]
            },
            { 
                name: "هراوة", 
                locations: ["📍 طريق ITH"],
                coordinates: [36.7300, 3.2800]
            },
            { 
                name: "رغاية", 
                locations: ["📍 حي الكروش"],
                coordinates: [36.7350, 3.2850]
            }
        ],
        stats: {
            municipalities: 3,
            locations: 3
        }
    },
    {
        id: 4,
        name: "بئر مراد رايس",
        coordinates: [36.7392, 3.0528],
        municipalities: [
            { 
                name: "بئرمرادرايس", 
                locations: ["🌲 غابة لاكونكورد"],
                coordinates: [36.7392, 3.0528]
            },
            { 
                name: "حيدرة", 
                locations: ["📍 أعالي حيدرة", "🌲 غابة بارادو"],
                coordinates: [36.7420, 3.0550]
            },
            { 
                name: "جسر قسنطينة", 
                locations: ["🌲 غابة Opla عين الملاحة"],
                coordinates: [36.7370, 3.0500]
            },
            { 
                name: "بئر خادم", 
                locations: ["📍 واد العبقي"],
                coordinates: [36.7400, 3.0480]
            },
            { 
                name: "السحاولة", 
                locations: ["📍 الأحياء الخضراء", "📍 حي 134 مسكن", "🌲 غابات أولاد بلحاج والغولة"],
                coordinates: [36.7350, 3.0530]
            }
        ],
        stats: {
            municipalities: 5,
            locations: 8
        }
    },
    {
        id: 5,
        name: "براقي",
        coordinates: [36.6667, 3.1167],
        municipalities: [
            { 
                name: "سيدي موسى", 
                locations: ["🌳 حديقة بوقرة 01", "📍 الطريق الولائي 14"],
                coordinates: [36.6667, 3.1167]
            },
            { 
                name: "براقي", 
                locations: ["📍 حي 1200 مسكن بحوش الميهوب"],
                coordinates: [36.6700, 3.1200]
            },
            { 
                name: "الكاليتوس", 
                locations: ["📍 حي البشير بومعزة"],
                coordinates: [36.6650, 3.1150]
            }
        ],
        stats: {
            municipalities: 3,
            locations: 4
        }
    },
    {
        id: 6,
        name: "الحراش",
        coordinates: [36.7167, 3.1667],
        municipalities: [
            { 
                name: "الحراش", 
                locations: ["🚦 محول زميرلي"],
                coordinates: [36.7167, 3.1667]
            },
            { 
                name: "بوروبة", 
                locations: ["📍 خلف متوسطة بوعمامة"],
                coordinates: [36.7200, 3.1700]
            },
            { 
                name: "باش جراح", 
                locations: ["🚦 محول التنس", "📍 نفق واد اوشايح"],
                coordinates: [36.7150, 3.1650]
            },
            { 
                name: "واد السمار", 
                locations: ["📍 خلف معهد ITEM"],
                coordinates: [36.7180, 3.1680]
            }
        ],
        stats: {
            municipalities: 4,
            locations: 5
        }
    },
    {
        id: 7,
        name: "بوزريعة",
        coordinates: [36.8025, 3.0422],
        municipalities: [
            { 
                name: "بوزريعة", 
                locations: ["📍 حي سيلاست", "🌲 غابة 19 جوان"],
                coordinates: [36.8025, 3.0422]
            },
            { 
                name: "بني مسوس", 
                locations: ["📍 سيدي يوسف بمحاذاة الحضيرة"],
                coordinates: [36.7980, 3.0380]
            },
            { 
                name: "الأبيار", 
                locations: ["🏫 مدرسة السعيد بوخالفة"],
                coordinates: [36.8050, 3.0450]
            },
            { 
                name: "بن عكنون", 
                locations: ["📍 طريق الحوضين"],
                coordinates: [36.8000, 3.0400]
            }
        ],
        stats: {
            municipalities: 4,
            locations: 6
        }
    },
    {
        id: 8,
        name: "الدار البيضاء",
        coordinates: [36.7167, 3.2167],
        municipalities: [
            { 
                name: "برج البحري", 
                locations: ["📍 حي باتيجاك"],
                coordinates: [36.7167, 3.2167]
            },
            { 
                name: "المحمدية", 
                locations: ["📍 حي زرهوني"],
                coordinates: [36.7200, 3.2200]
            },
            { 
                name: "المرسى", 
                locations: ["🌳 حديقة بارك كومينال"],
                coordinates: [36.7150, 3.2150]
            },
            { 
                name: "باب الزوار", 
                locations: ["📍 حي الجرف"],
                coordinates: [36.7180, 3.2180]
            },
            { 
                name: "برج الكيفان", 
                locations: ["📍 أحياء متعددة", "📍 الطريق الوطني 24"],
                coordinates: [36.7220, 3.2220]
            },
            { 
                name: "الدار البيضاء", 
                locations: ["📍 حي SNTP", "📍 المدينة الجديدة"],
                coordinates: [36.7250, 3.2250]
            },
            { 
                name: "عين طاية", 
                locations: ["📍 حي كومينال 128 مسكن", "📍 الطريق الوطني 24"],
                coordinates: [36.7100, 3.2100]
            }
        ],
        stats: {
            municipalities: 7,
            locations: 11
        }
    },
    {
        id: 9,
        name: "حسين داي",
        coordinates: [36.7500, 3.0667],
        municipalities: [
            { 
                name: "القبة", 
                locations: ["🌲 غابة العناصر 4", "📍 طرق المنظر الجميل"],
                coordinates: [36.7500, 3.0667]
            },
            { 
                name: "حسين داي", 
                locations: ["📍 إقامة ماية", "📍 طريق فرنان حنفي"],
                coordinates: [36.7550, 3.0700]
            },
            { 
                name: "المقرية", 
                locations: ["📍 طريق الربوة الحمراء"],
                coordinates: [36.7520, 3.0680]
            },
            { 
                name: "محمد بلوزداد", 
                locations: ["🌲 الفضاء الغابي", "📍 الطرق"],
                coordinates: [36.7480, 3.0650]
            }
        ],
        stats: {
            municipalities: 4,
            locations: 7
        }
    },
    {
        id: 10,
        name: "الشراقة",
        coordinates: [36.7500, 2.9000],
        municipalities: [
            { 
                name: "الشراقة", 
                locations: ["🎾 أمام القاعة متعددة الرياضات"],
                coordinates: [36.7500, 2.9000]
            },
            { 
                name: "عين البنيان", 
                locations: ["📍 حي 500 مسكن"],
                coordinates: [36.7550, 2.9050]
            },
            { 
                name: "الحمامات", 
                locations: ["🌲 غابة باينام"],
                coordinates: [36.7520, 2.9020]
            },
            { 
                name: "دالي إبراهيم", 
                locations: ["📍 حي الزيانية", "📍 الرياح الكبرى"],
                coordinates: [36.7480, 2.8980]
            },
            { 
                name: "أولاد فايت", 
                locations: ["📍 حي بلاطو الجنوبي"],
                coordinates: [36.7450, 2.8950]
            }
        ],
        stats: {
            municipalities: 5,
            locations: 7
        }
    },
    {
        id: 11,
        name: "سيدي عبدالله",
        coordinates: [36.7167, 2.8500],
        municipalities: [
            { 
                name: "المعالمة", 
                locations: ["🌲 غابة مقطع خيرة (12 ألف شجرة)"],
                coordinates: [36.7167, 2.8500]
            }
        ],
        stats: {
            municipalities: 1,
            locations: 1
        }
    },
    {
        id: 12,
        name: "سيدي امحمد",
        coordinates: [36.7667, 3.0500],
        municipalities: [
            { 
                name: "المدنية", 
                locations: ["📍 ساحة الفداء"],
                coordinates: [36.7667, 3.0500]
            },
            { 
                name: "المرادية", 
                locations: ["🏫 متوسطة أم عمار سمية"],
                coordinates: [36.7700, 3.0550]
            },
            { 
                name: "سيدي امحمد", 
                locations: ["📍 مواقع متعددة"],
                coordinates: [36.7680, 3.0520]
            },
            { 
                name: "الجزائر الوسطى", 
                locations: ["📍 عين زبوجة"],
                coordinates: [36.7650, 3.0480]
            }
        ],
        stats: {
            municipalities: 4,
            locations: 5
        }
    },
    {
        id: 13,
        name: "باب الوادي",
        coordinates: [36.7913, 3.0574],
        municipalities: [
            { 
                name: "واد قريش", 
                locations: ["📍 نهج حسن ناشف", "📍 قاليلي", "🏫 مدرسة صادق رابح"],
                coordinates: [36.7880, 3.0550]
            },
            { 
                name: "الرايس حميدو", 
                locations: ["🌲 غابة 19 جوان", "🏫 مدرسة بابا عروج"],
                coordinates: [36.7940, 3.0590]
            },
            { 
                name: "القصبة", 
                locations: ["📍 وريدة مداد"],
                coordinates: [36.7860, 3.0600]
            },
            { 
                name: "باب الوادي", 
                locations: ["📍 حي رشيد كواش", "🏫 مدرسة محمد بوضياف", "🏫 متوسطة القطار"],
                coordinates: [36.7920, 3.0580]
            },
            { 
                name: "بولوغين", 
                locations: ["📍 حي الجايس", "🏫 مدرسة مولود فرعون"],
                coordinates: [36.7950, 3.0560]
            }
        ],
        stats: {
            municipalities: 5,
            locations: 11
        }
    },
    {
        id: 14,
        name: "درارية",
        coordinates: [36.7167, 3.0167],
        municipalities: [
            { 
                name: "العاشور", 
                locations: ["📍 الطريق الاجتنابي 05 جويلية"],
                coordinates: [36.7167, 3.0167]
            },
            { 
                name: "درارية", 
                locations: ["📍 حي 1600 مسكن السبالة"],
                coordinates: [36.7200, 3.0200]
            },
            { 
                name: "بابا حسن", 
                locations: ["📍 حي 600 مسكن اجتماعي الجديد"],
                coordinates: [36.7180, 3.0180]
            },
            { 
                name: "دويرة", 
                locations: ["📍 المحيط الداخلي لسد دويرة"],
                coordinates: [36.7150, 3.0150]
            },
            { 
                name: "خرايسية", 
                locations: ["📍 التنسيق مع بلدية العاشور"],
                coordinates: [36.7220, 3.0220]
            }
        ],
        stats: {
            municipalities: 5,
            locations: 6
        }
    }
];

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    // نظام التبويب
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // إزالة النشاط من جميع الأزرار
            tabBtns.forEach(b => b.classList.remove('active'));
            // إضافة النشاط للزر المحدد
            this.classList.add('active');
            
            // إخفاء جميع المحتويات
            tabPanes.forEach(pane => pane.classList.remove('active'));
            // إظهار المحتوى المحدد
            document.getElementById(tabId).classList.add('active');
            
            // إذا كانت الخريطة، قم بتحديث حجمها
            if (tabId === 'map') {
                setTimeout(() => {
                    map.invalidateSize();
                }, 300);
            }
        });
    });
    
    // إنشاء لوحة المقاطعات
    const districtsList = document.getElementById('districtsList');
    const districtCount = document.getElementById('districtCount');
    const locationCount = document.getElementById('locationCount');
    
    function renderDistrictsList(districts = districtsData) {
        districtsList.innerHTML = '';
        
        // تحديث العداد
        districtCount.textContent = `عرض ${districts.length} من أصل ${districtsData.length} مقاطعة`;
        
        if (districts.length === 0) {
            districtsList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <h3>لا توجد نتائج</h3>
                    <p>جرب استخدام كلمات بحث أخرى</p>
                </div>
            `;
            return;
        }
        
        districts.forEach(district => {
            const districtCard = document.createElement('div');
            districtCard.className = 'district-card';
            districtCard.setAttribute('data-district-id', district.id);
            districtCard.innerHTML = `
                <div class="district-header">
                    <div class="district-name">
                        <i class="fas fa-tree"></i>
                        ${district.name}
                    </div>
                    <div class="district-stats">
                        <div class="district-stat">${district.stats.municipalities} بلدية</div>
                        <div class="district-stat">${district.stats.locations} موقع</div>
                    </div>
                </div>
                <div class="municipality-list">
                    ${district.municipalities.map(mun => `
                        <div class="municipality-item">
                            <div class="municipality-name">🏘️ ${mun.name}</div>
                            <div class="location-details">
                                ${mun.locations.map(loc => `
                                    <div class="location-item">
                                        <span>${loc}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
            
            districtCard.addEventListener('click', function() {
                // الانتقال إلى تبويب الخريطة
                tabBtns.forEach(b => b.classList.remove('active'));
                document.querySelector('[data-tab="map"]').classList.add('active');
                
                tabPanes.forEach(pane => pane.classList.remove('active'));
                document.getElementById('map').classList.add('active');
                
                // التركيز على المقاطعة في الخريطة
                map.setView(district.coordinates, 13);
                
                // فتح نافذة المعلومات للمقاطعة
                setTimeout(() => {
                    const marker = markers.find(m => m.district.id === district.id).marker;
                    marker.openPopup();
                }, 500);
                
                // إظهار إشعار
                showNotification(`تم التركيز على مقاطعة ${district.name}`);
            });
            
            districtsList.appendChild(districtCard);
        });
    }
    
    // عرض القائمة أول مرة
    renderDistrictsList();
    
    // إضافة وظيفة البحث
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            renderDistrictsList();
            return;
        }
        
        const filteredDistricts = districtsData.filter(district => {
            // البحث في اسم المقاطعة
            if (district.name.toLowerCase().includes(searchTerm)) {
                return true;
            }
            
            // البحث في أسماء البلديات
            const municipalityMatch = district.municipalities.some(mun => 
                mun.name.toLowerCase().includes(searchTerm)
            );
            
            if (municipalityMatch) {
                return true;
            }
            
            // البحث في المواقع
            const locationMatch = district.municipalities.some(mun => 
                mun.locations.some(loc => loc.toLowerCase().includes(searchTerm))
            );
            
            return locationMatch;
        });
        
        renderDistrictsList(filteredDistricts);
    });
    
    // تهيئة الخريطة
    const map = L.map('mapContainer').setView([36.7525, 3.0420], 11);
    
    // إضافة طبقة الخريطة
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // إضافة علامات للمقاطعات
    const markers = [];
    
    districtsData.forEach(district => {
        // علامة المقاطعة الرئيسية
        const districtMarker = L.marker(district.coordinates)
            .addTo(map)
            .bindPopup(`
                <div style="text-align: right; direction: rtl; max-width: 280px;">
                    <h3 style="margin: 0 0 10px 0; color: #2e7d32; border-bottom: 2px solid #e0f2e1; padding-bottom: 5px;">
                        <i class="fas fa-tree"></i> ${district.name}
                    </h3>
                    <div style="max-height: 250px; overflow-y: auto;">
                        ${district.municipalities.map(mun => `
                            <div style="margin-bottom: 8px;">
                                <div style="font-weight: bold; color: #1b5e20; margin-bottom: 5px;">
                                    🏘️ ${mun.name}
                                </div>
                                <div style="padding-right: 10px; font-size: 13px;">
                                    ${mun.locations.map(loc => `<div style="margin-bottom: 3px;">${loc}</div>`).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `);
        
        markers.push({
            district: district,
            marker: districtMarker
        });
        
        // إضافة علامات للبلديات
        district.municipalities.forEach(municipality => {
            L.marker(municipality.coordinates)
                .addTo(map)
                .bindPopup(`
                    <div style="text-align: right; direction: rtl; max-width: 250px;">
                        <h4 style="margin: 0 0 8px 0; color: #2e7d32;">
                            🏘️ ${municipality.name}
                        </h4>
                        <div style="font-size: 13px;">
                            ${municipality.locations.map(loc => `<div style="margin-bottom: 3px;">${loc}</div>`).join('')}
                        </div>
                    </div>
                `);
        });
    });
    
    // إضافة عناصر التحكم في الخريطة
    document.getElementById('zoomIn').addEventListener('click', function() {
        map.zoomIn();
    });
    
    document.getElementById('zoomOut').addEventListener('click', function() {
        map.zoomOut();
    });
    
    document.getElementById('currentLocation').addEventListener('click', function() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function(position) {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                map.setView([lat, lng], 13);
                showNotification('تم تحديد موقعك الحالي');
            }, function() {
                showNotification('تعذر الوصول إلى موقعك الحالي');
            });
        } else {
            showNotification('المتصفح لا يدعم خدمة تحديد الموقع');
        }
    });
    
    // وظيفة إظهار الإشعارات
    function showNotification(message) {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.style.display = 'block';
        
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }
    
    // تأثيرات تفاعلية للبطاقات
    document.addEventListener('click', function(e) {
        if (e.target.closest('.district-card')) {
            const cards = document.querySelectorAll('.district-card');
            cards.forEach(card => {
                card.style.transform = 'translateY(0)';
                card.style.boxShadow = '0 5px 15px rgba(0,0,0,0.05)';
            });
            
            const clickedCard = e.target.closest('.district-card');
            clickedCard.style.transform = 'translateY(-5px)';
            clickedCard.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
        }
    });
    
    // حساب إجمالي مواقع الغرس
    const totalLocations = districtsData.reduce((sum, district) => sum + district.stats.locations, 0);
    locationCount.textContent = `إجمالي مواقع الغرس: ${totalLocations} موقع`;
});