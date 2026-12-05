/* ==========================================================================
   Static sample data for the Shop screens (Round 1 frontend mockup).
   This file is plain hardcoded data. No server, database or API exists.
   ========================================================================== */
window.JC_SHOP_DATA = {
  shops: [
    {
      id: 'shop1',
      name: 'মা ও শিশু বাজার',
      nameEn: 'Ma o Shishu Bazar',
      category: 'শিশুর যত্ন',
      categoryEn: 'Baby care',
      rating: 4.8,
      tagline: 'প্রতিদিনের মা ও শিশুর যত্ন',
      taglineEn: 'Everyday care for mother and baby',
      icon: 'heart',
      color: '#F7C8D3',
      ink: '#6E3139',
      products: [
        { name: 'ফিডিং বোতল', nameEn: 'Feeding bottle', price: 450, icon: 'bottle' },
        { name: 'নবজাতকের ডায়াপার (S)', nameEn: 'Newborn diapers (S)', price: 850, icon: 'drop' },
        { name: 'বেবি লোশন', nameEn: 'Baby lotion', price: 320, icon: 'drop' }
      ]
    },
    {
      id: 'shop2',
      name: 'নূরজাহান বেবি স্টোর',
      nameEn: 'Nurjahan Baby Store',
      category: 'পোশাক',
      categoryEn: 'Clothing',
      rating: 4.6,
      tagline: 'নবজাতকের জন্য নরম ও নিরাপদ পোশাক',
      taglineEn: 'Soft, safe clothing for newborns',
      icon: 'shirt',
      color: '#DCE4EC',
      ink: '#24303B',
      products: [
        { name: 'নরম কম্বল', nameEn: 'Soft blanket', price: 650, icon: 'shirt' },
        { name: 'নিউবর্ন ড্রেস সেট', nameEn: 'Newborn dress set', price: 540, icon: 'shirt' }
      ]
    },
    {
      id: 'shop3',
      name: 'শিশু ফার্মেসি',
      nameEn: 'Shishu Pharmacy',
      category: 'স্বাস্থ্য',
      categoryEn: 'Health',
      rating: 4.9,
      tagline: 'শিশুর জন্য নিরাপদ ওষুধ ও প্রয়োজনীয় সামগ্রী',
      taglineEn: 'Baby-safe medicines and essentials',
      icon: 'cross',
      color: '#E6ECD9',
      ink: '#3F4E2E',
      products: [
        { name: 'ডিজিটাল থার্মোমিটার', nameEn: 'Digital thermometer', price: 380, icon: 'cross' },
        { name: 'বেবি ওয়াইপস', nameEn: 'Baby wipes', price: 220, icon: 'drop' },
        { name: 'হ্যান্ড স্যানিটাইজার', nameEn: 'Hand sanitiser', price: 180, icon: 'shield' }
      ]
    },
    {
      id: 'shop4',
      name: 'মিল্কি ওয়ে',
      nameEn: 'Milky Way',
      category: 'খাওয়ানো',
      categoryEn: 'Feeding',
      rating: 4.7,
      tagline: 'বুকের দুধ খাওয়ানোর সহায়ক সরঞ্জাম',
      taglineEn: 'Bottles, pumps and feeding support',
      icon: 'bottle',
      color: '#F7C8D3',
      ink: '#6E3139',
      products: [
        { name: 'ব্রেস্ট পাম্প', nameEn: 'Breast pump', price: 2200, icon: 'heart' },
        { name: 'মিল্ক স্টোরেজ ব্যাগ', nameEn: 'Milk storage bags', price: 350, icon: 'bottle' }
      ]
    },
    {
      id: 'shop5',
      name: 'গ্রিন লিফ অর্গানিকস',
      nameEn: 'Green Leaf Organics',
      category: 'মায়ের যত্ন',
      categoryEn: 'Mother care',
      rating: 4.5,
      tagline: 'গর্ভাবস্থার জন্য অর্গানিক স্কিনকেয়ার',
      taglineEn: 'Organic skincare for pregnancy',
      icon: 'drop',
      color: '#E9DDF2',
      ink: '#4B2D62',
      products: [
        { name: 'স্ট্রেচ মার্ক ক্রিম', nameEn: 'Stretch mark cream', price: 480, icon: 'drop' },
        { name: 'অর্গানিক বডি অয়েল', nameEn: 'Organic body oil', price: 620, icon: 'heart' }
      ]
    },
    {
      id: 'shop6',
      name: 'কমফোর্ট কর্নার',
      nameEn: 'Comfort Corner',
      category: 'নার্সারি',
      categoryEn: 'Nursery',
      rating: 4.4,
      tagline: 'কম্বল, বিছানা ও নার্সারির মূল সামগ্রী',
      taglineEn: 'Blankets, bedding and nursery basics',
      icon: 'bag',
      color: '#FBEDD2',
      ink: '#6B4200',
      products: [
        { name: 'নার্সারি বেডিং সেট', nameEn: 'Nursery bedding set', price: 1450, icon: 'bag' },
        { name: 'বেবি ম্যাট্রেস', nameEn: 'Baby mattress', price: 1200, icon: 'bag' }
      ]
    }
  ],

  offers: [
    {
      id: 'offer1',
      shopId: 'shop3',
      shopName: 'শিশু ফার্মেসি',
      shopNameEn: 'Shishu Pharmacy',
      title: '২০% ছাড় শিশু ফার্মেসিতে',
      titleEn: '20% off at Shishu Pharmacy',
      discountLabel: '২০%',
      discountLabelEn: '20%',
      code: 'SHISHU20',
      validUntil: '2027-03-31',
      type: 'percent',
      value: 20,
      minSpend: 500,
      maxDiscount: 300
    },
    {
      id: 'offer2',
      shopId: 'shop4',
      shopName: 'মিল্কি ওয়ে',
      shopNameEn: 'Milky Way',
      title: '১০০৳ ছাড় মিল্কি ওয়েতে',
      titleEn: '৳100 off at Milky Way',
      discountLabel: '১০০৳',
      discountLabelEn: '৳100',
      code: 'MILK100',
      validUntil: '2027-06-30',
      type: 'amount',
      value: 100,
      minSpend: 800
    },
    {
      id: 'offer3',
      shopId: 'shop6',
      shopName: 'কমফোর্ট কর্নার',
      shopNameEn: 'Comfort Corner',
      title: '১৫% ছাড় নার্সারি সামগ্রীতে',
      titleEn: '15% off nursery essentials',
      discountLabel: '১৫%',
      discountLabelEn: '15%',
      code: 'COMFY15',
      validUntil: '2027-01-31',
      type: 'percent',
      value: 15,
      minSpend: 1000,
      maxDiscount: 250
    },
    {
      id: 'offer4',
      shopId: 'shop1',
      shopName: 'মা ও শিশু বাজার',
      shopNameEn: 'Ma o Shishu Bazar',
      title: '৫০৳ ছাড় প্রথম অর্ডারে',
      titleEn: '৳50 off your first order',
      discountLabel: '৫০৳',
      discountLabelEn: '৳50',
      code: 'BABY50',
      validUntil: '2026-08-31',
      type: 'amount',
      value: 50,
      minSpend: 300
    },
    {
      id: 'offer5',
      shopId: 'shop5',
      shopName: 'গ্রিন লিফ অর্গানিকস',
      shopNameEn: 'Green Leaf Organics',
      title: '৬০৳ ফ্রি ডেলিভারি',
      titleEn: '৳60 free delivery',
      discountLabel: 'ফ্রি',
      discountLabelEn: 'Free',
      code: 'GREENFREE',
      validUntil: '2027-02-28',
      type: 'amount',
      value: 60,
      minSpend: 600
    }
  ],

  vouchers: [
    {
      code: 'WELCOME10',
      label: '১০% ছাড়',
      labelEn: '10% off',
      type: 'percent',
      value: 10,
      minSpend: 0,
      maxDiscount: 200,
      expiry: '2027-06-30',
      status: 'active'
    },
    {
      code: 'MOM200',
      label: '২০০৳ ছাড়',
      labelEn: '৳200 off',
      type: 'amount',
      value: 200,
      minSpend: 1500,
      expiry: '2027-03-31',
      status: 'active'
    },
    {
      code: 'SHISHU20',
      label: '২০% ছাড়',
      labelEn: '20% off',
      type: 'percent',
      value: 20,
      minSpend: 500,
      maxDiscount: 300,
      expiry: '2027-03-31',
      status: 'active'
    },
    {
      code: 'OLD15',
      label: '১৫% ছাড়',
      labelEn: '15% off',
      type: 'percent',
      value: 15,
      minSpend: 0,
      maxDiscount: 250,
      expiry: '2026-08-31',
      status: 'expired'
    },
    {
      code: 'USED50',
      label: '৫০৳ ছাড়',
      labelEn: '৳50 off',
      type: 'amount',
      value: 50,
      minSpend: 0,
      expiry: '2027-01-31',
      status: 'used'
    }
  ],

  orders: [
    {
      id: 'JC-2026-1046',
      date: '2026-12-04',
      shopId: 'shop3',
      shopName: 'শিশু ফার্মেসি',
      shopNameEn: 'Shishu Pharmacy',
      items: [
        { name: 'ডিজিটাল থার্মোমিটার', nameEn: 'Digital thermometer', qty: 1, price: 380 },
        { name: 'বেবি ওয়াইপস', nameEn: 'Baby wipes', qty: 2, price: 220 }
      ],
      subtotal: 820,
      discount: 0,
      total: 820,
      status: 'out_for_delivery',
      timeline: {
        placed: '2026-12-04',
        confirmed: '2026-12-04',
        packed: '2026-12-05',
        shipped: '2026-12-05',
        out_for_delivery: '2026-12-05'
      },
      eta: '2026-12-05'
    },
    {
      id: 'JC-2026-1042',
      date: '2026-12-01',
      shopId: 'shop1',
      shopName: 'মা ও শিশু বাজার',
      shopNameEn: 'Ma o Shishu Bazar',
      items: [
        { name: 'ফিডিং বোতল', nameEn: 'Feeding bottle', qty: 1, price: 450 },
        { name: 'নবজাতকের ডায়াপার (S)', nameEn: 'Newborn diapers (S)', qty: 1, price: 850 },
        { name: 'বেবি লোশন', nameEn: 'Baby lotion', qty: 1, price: 320 }
      ],
      subtotal: 1620,
      discount: 100,
      total: 1520,
      status: 'shipped',
      timeline: {
        placed: '2026-12-01',
        confirmed: '2026-12-01',
        packed: '2026-12-02',
        shipped: '2026-12-03'
      },
      eta: '2026-12-07'
    },
    {
      id: 'JC-2026-1038',
      date: '2026-11-25',
      shopId: 'shop4',
      shopName: 'মিল্কি ওয়ে',
      shopNameEn: 'Milky Way',
      items: [
        { name: 'ব্রেস্ট পাম্প', nameEn: 'Breast pump', qty: 1, price: 2200 },
        { name: 'মিল্ক স্টোরেজ ব্যাগ', nameEn: 'Milk storage bags', qty: 1, price: 350 }
      ],
      subtotal: 2550,
      discount: 100,
      total: 2450,
      status: 'delivered',
      timeline: {
        placed: '2026-11-25',
        confirmed: '2026-11-25',
        packed: '2026-11-26',
        shipped: '2026-11-27',
        out_for_delivery: '2026-11-29',
        delivered: '2026-11-29'
      },
      eta: '2026-11-29'
    },
    {
      id: 'JC-2026-1029',
      date: '2026-11-18',
      shopId: 'shop3',
      shopName: 'শিশু ফার্মেসি',
      shopNameEn: 'Shishu Pharmacy',
      items: [
        { name: 'ডিজিটাল থার্মোমিটার', nameEn: 'Digital thermometer', qty: 1, price: 380 },
        { name: 'বেবি ওয়াইপস', nameEn: 'Baby wipes', qty: 1, price: 220 }
      ],
      subtotal: 600,
      discount: 0,
      total: 600,
      status: 'delivered',
      timeline: {
        placed: '2026-11-18',
        confirmed: '2026-11-18',
        packed: '2026-11-19',
        shipped: '2026-11-20',
        out_for_delivery: '2026-11-21',
        delivered: '2026-11-21'
      },
      eta: '2026-11-21'
    },
    {
      id: 'JC-2026-1015',
      date: '2026-10-30',
      shopId: 'shop6',
      shopName: 'কমফোর্ট কর্নার',
      shopNameEn: 'Comfort Corner',
      items: [
        { name: 'নার্সারি বেডিং সেট', nameEn: 'Nursery bedding set', qty: 1, price: 1450 }
      ],
      subtotal: 1450,
      discount: 0,
      total: 1450,
      status: 'cancelled',
      timeline: {
        placed: '2026-10-30',
        cancelled: '2026-10-31'
      },
      eta: ''
    },
    {
      id: 'JC-2026-1007',
      date: '2026-10-12',
      shopId: 'shop2',
      shopName: 'নূরজাহান বেবি স্টোর',
      shopNameEn: 'Nurjahan Baby Store',
      items: [
        { name: 'নরম কম্বল', nameEn: 'Soft blanket', qty: 1, price: 650 },
        { name: 'নিউবর্ন ড্রেস সেট', nameEn: 'Newborn dress set', qty: 1, price: 540 }
      ],
      subtotal: 1190,
      discount: 0,
      total: 1190,
      status: 'delivered',
      timeline: {
        placed: '2026-10-12',
        confirmed: '2026-10-12',
        packed: '2026-10-13',
        shipped: '2026-10-14',
        out_for_delivery: '2026-10-16',
        delivered: '2026-10-16'
      },
      eta: '2026-10-16'
    },
    {
      id: 'JC-2026-0998',
      date: '2026-09-20',
      shopId: 'shop5',
      shopName: 'গ্রিন লিফ অর্গানিকস',
      shopNameEn: 'Green Leaf Organics',
      items: [
        { name: 'স্ট্রেচ মার্ক ক্রিম', nameEn: 'Stretch mark cream', qty: 1, price: 480 },
        { name: 'অর্গানিক বডি অয়েল', nameEn: 'Organic body oil', qty: 1, price: 620 }
      ],
      subtotal: 1100,
      discount: 100,
      total: 1000,
      status: 'delivered',
      timeline: {
        placed: '2026-09-20',
        confirmed: '2026-09-20',
        packed: '2026-09-21',
        shipped: '2026-09-22',
        out_for_delivery: '2026-09-24',
        delivered: '2026-09-24'
      },
      eta: '2026-09-24'
    }
  ]
};
