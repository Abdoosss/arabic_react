import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Modal from '../components/Modal';
import HeroSlidesModal from '../components/HeroSlidesModal';
import ContentModal from '../components/ContentModal';
import productsData from '../data/products.json';

const Dashboard = () => {
    const { isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('products');
    const [products, setProducts] = useState(productsData);
    const [users, setUsers] = useState([]);
    const [categories, setCategories] = useState(['My Break', 'Ghassanko']);
    const [bookings, setBookings] = useState([]);
    const [siteContent, setSiteContent] = useState({});
    const [showModal, setShowModal] = useState(false);
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [showContentModal, setShowContentModal] = useState(false);
    const [showHeroModal, setShowHeroModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [editingCategory, setEditingCategory] = useState(null);
    const [editingContent, setEditingContent] = useState(null);

    useEffect(() => {
        if (!isAdmin) {
            navigate('/');
            return;
        }

        // Load users from localStorage
        const savedUsers = JSON.parse(localStorage.getItem('users') || '[]');
        setUsers(savedUsers);

        // Load categories from localStorage
        const savedCategories = JSON.parse(localStorage.getItem('categories') || '["My Break", "Ghassanko"]');
        setCategories(savedCategories);

        // Load bookings from localStorage
        const savedBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
        setBookings(savedBookings);

        // Load site content from localStorage
        const savedContent = JSON.parse(localStorage.getItem('siteContent') || '{}');
        const defaultContent = {
            hero: {
                slides: [
                    {
                        id: 1,
                        title: 'مرحباً بكم في عالم ماي بريك',
                        subtitle: 'اكتشف أجمل مجموعة من الكنب والكراسي الفاخرة',
                        buttonText: 'تسوق الآن',
                        backgroundImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=600&fit=crop'
                    },
                    {
                        id: 2,
                        title: 'راحة لا مثيل لها',
                        subtitle: 'كراسي لايزي بوي بأحدث التقنيات والتصاميم العصرية',
                        buttonText: 'اكتشف المزيد',
                        backgroundImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=600&fit=crop'
                    },
                    {
                        id: 3,
                        title: 'غسانكو للأثاث الكلاسيكي',
                        subtitle: 'قطع أثاث أنيقة تضفي لمسة من الفخامة على منزلك',
                        buttonText: 'استكشف المجموعة',
                        backgroundImage: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200&h=600&fit=crop'
                    }
                ]
            },
            myBreak: {
                title: 'مجموعة ماي بريك',
                subtitle: 'الراحة والاسترخاء',
                description: 'تجربة استثنائية في عالم الراحة والاسترخاء. كنبنا وكراسي اللايزي بوي مصممة بأحدث التقنيات لتوفر لك أقصى درجات الراحة والفخامة في منزلك.',
                buttonText: 'استكشف مجموعة ماي بريك',
                image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop'
            },
            ghassanko: {
                title: 'مجموعة غسانكو',
                subtitle: 'الأناقة الكلاسيكية',
                description: 'الأناقة الكلاسيكية تلتقي بالحرفية العالية. مجموعة غسانكو تقدم قطع أثاث كلاسيكية مصنوعة من أجود أنواع الخشب الطبيعي لتضفي لمسة من الفخامة على منزلك.',
                buttonText: 'استكشف مجموعة غسانكو',
                image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=400&fit=crop'
            },
            about: {
                header: {
                    title: 'من نحن',
                    subtitle: 'نحن شركة رائدة في مجال الأثاث المنزلي الفاخر',
                    description: 'نجمع بين الحرفية التقليدية والتصاميم العصرية لنقدم لك أجود قطع الأثاث التي تناسب ذوقك وتلبي احتياجاتك'
                },
                story: {
                    title: 'قصتنا',
                    content: 'بدأت رحلتنا منذ أكثر من 20 عاماً بحلم بسيط: تقديم أثاث عالي الجودة يجمع بين الراحة والأناقة والمتانة. من ورشة صغيرة إلى شركة رائدة في السوق المصري.',
                    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop'
                },
                myBreakSection: {
                    title: 'مجموعة ماي بريك',
                    subtitle: 'الراحة والاسترخاء',
                    description: 'مجموعة "ماي بريك" هي تجسيد لمفهوم الراحة الحقيقية. كنبنا وكراسي اللايزي بوي مصممة بأحدث التقنيات لتوفر لك تجربة استرخاء لا مثيل لها.',
                    features: ['جلد طبيعي فاخر 100%', 'تقنيات مساج متطورة', 'ضمان 5 سنوات'],
                    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=400&fit=crop'
                },
                ghassankoSection: {
                    title: 'مجموعة غسانكو',
                    subtitle: 'الأناقة الكلاسيكية',
                    description: 'مجموعة "غسانكو" تجسد الأناقة الكلاسيكية والحرفية التقليدية. قطع أثاث مصنوعة من أجود أنواع الخشب الطبيعي بتصاميم خالدة تضفي لمسة من الفخامة على منزلك.',
                    features: ['خشب طبيعي عالي الجودة', 'حرفية يدوية متقنة', 'تصاميم كلاسيكية خالدة'],
                    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=400&fit=crop'
                },
                values: {
                    title: 'قيمنا ومبادئنا',
                    subtitle: 'نؤمن بمجموعة من القيم التي توجه عملنا وتضمن رضا عملائنا',
                    items: {
                        quality: {
                            title: 'الجودة',
                            description: 'نحرص على استخدام أجود المواد والعمل مع أمهر الحرفيين لضمان أعلى معايير الجودة'
                        },
                        comfort: {
                            title: 'الراحة',
                            description: 'راحة عملائنا هي أولويتنا، نصمم كل قطعة لتوفر أقصى درجات الراحة والاسترخاء'
                        },
                        innovation: {
                            title: 'الابتكار',
                            description: 'نواكب أحدث التقنيات والتصاميم لنقدم منتجات مبتكرة تلبي احتياجات العصر'
                        }
                    }
                },
                cta: {
                    title: 'جاهز لتجربة الفرق؟',
                    description: 'زر معرضنا اليوم واكتشف مجموعتنا الكاملة من الأثاث الفاخر',
                    buttonText: 'تواصل معنا',
                    secondaryButtonText: 'تصفح المنتجات'
                }
            },
            contact: {
                title: 'تواصل معنا',
                subtitle: 'نحن هنا لمساعدتك',
                description: 'تواصل معنا للحصول على استشارة مجانية أو لأي استفسارات حول منتجاتنا',
                phone: '+20 123 456 7890',
                email: 'info@mybreak-ghassanko.com',
                address: 'القاهرة، مصر',
                workingHours: 'السبت - الخميس: 9:00 ص - 9:00 م',
                mapUrl: 'https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d4189.440832738498!2d31.796640284851843!3d31.420960581402568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzHCsDI1JzE1LjUiTiAzMcKwNDcnNDAuMCJF!5e1!3m2!1sar!2seg!4v1761516415312!5m2!1sar!2seg',
                formTitle: 'أرسل لنا رسالة',
                formDescription: 'املأ النموذج أدناه وسنتواصل معك في أقرب وقت ممكن'
            },
            footer: {
                description: 'نحن نقدم أجود أنواع الأثاث المنزلي بتصاميم عصرية وكلاسيكية تناسب جميع الأذواق. من كنب ماي بريك الفاخرة إلى مجموعة غسانكو الكلاسيكية، نضمن لك الجودة والراحة.',
                phone: '+20 123 456 7890',
                email: 'info@mybreak-ghassanko.com',
                address: 'القاهرة، مصر',
                facebookUrl: 'https://facebook.com',
                instagramUrl: 'https://instagram.com',
                whatsappUrl: 'https://whatsapp.com'
            },
            header: {
                logoText: 'ماي بريك & غسانكو',
                logoImage: '',
                showLogoText: true,
                showLogoImage: false
            }
        };
        setSiteContent({ ...defaultContent, ...savedContent });
    }, [isAdmin, navigate]);

    const handleDeleteProduct = (productId) => {
        const updatedProducts = products.filter(p => p.id !== productId);
        setProducts(updatedProducts);
        toast.success('تم حذف المنتج بنجاح');
    };

    const handleEditProduct = (product) => {
        setEditingProduct(product);
        setShowModal(true);
    };

    const handleAddProduct = () => {
        setEditingProduct(null);
        setShowModal(true);
    };

    const handleSaveProduct = (productData) => {
        if (editingProduct) {
            // Edit existing product
            const updatedProducts = products.map(p =>
                p.id === editingProduct.id ? { ...productData, id: editingProduct.id } : p
            );
            setProducts(updatedProducts);
            toast.success('تم تحديث المنتج بنجاح');
        } else {
            // Add new product
            const newProduct = {
                ...productData,
                id: Date.now(),
                images: productData.images || ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800']
            };
            setProducts([...products, newProduct]);
            toast.success('تم إضافة المنتج بنجاح');
        }
        setShowModal(false);
        setEditingProduct(null);
    };

    // Category management functions
    const handleAddCategory = () => {
        setEditingCategory(null);
        setShowCategoryModal(true);
    };

    const handleEditCategory = (category) => {
        setEditingCategory(category);
        setShowCategoryModal(true);
    };

    const handleDeleteCategory = (categoryToDelete) => {
        if (categories.length <= 1) {
            toast.error('يجب أن تحتوي على فئة واحدة على الأقل');
            return;
        }

        // Check if any products use this category
        const productsUsingCategory = products.filter(p => p.category === categoryToDelete);
        if (productsUsingCategory.length > 0) {
            toast.error(`لا يمكن حذف هذه الفئة لأنها تحتوي على ${productsUsingCategory.length} منتج`);
            return;
        }

        const updatedCategories = categories.filter(c => c !== categoryToDelete);
        setCategories(updatedCategories);
        localStorage.setItem('categories', JSON.stringify(updatedCategories));
        toast.success('تم حذف الفئة بنجاح');
    };

    const handleSaveCategory = (categoryName) => {
        if (!categoryName.trim()) {
            toast.error('يرجى إدخال اسم الفئة');
            return;
        }

        if (editingCategory) {
            // Edit existing category
            if (categories.includes(categoryName) && categoryName !== editingCategory) {
                toast.error('هذه الفئة موجودة بالفعل');
                return;
            }

            const updatedCategories = categories.map(c => c === editingCategory ? categoryName : c);
            setCategories(updatedCategories);

            // Update products that use this category
            const updatedProducts = products.map(p =>
                p.category === editingCategory ? { ...p, category: categoryName } : p
            );
            setProducts(updatedProducts);

            localStorage.setItem('categories', JSON.stringify(updatedCategories));
            toast.success('تم تحديث الفئة بنجاح');
        } else {
            // Add new category
            if (categories.includes(categoryName)) {
                toast.error('هذه الفئة موجودة بالفعل');
                return;
            }

            const updatedCategories = [...categories, categoryName];
            setCategories(updatedCategories);
            localStorage.setItem('categories', JSON.stringify(updatedCategories));
            toast.success('تم إضافة الفئة بنجاح');
        }

        setShowCategoryModal(false);
        setEditingCategory(null);
    };

    // Booking management functions
    const handleDeleteBooking = (bookingId) => {
        const updatedBookings = bookings.filter(b => b.id !== bookingId);
        setBookings(updatedBookings);
        localStorage.setItem('bookings', JSON.stringify(updatedBookings));
        toast.success('تم حذف الحجز بنجاح');
    };

    const handleUpdateBookingStatus = (bookingId, newStatus) => {
        const updatedBookings = bookings.map(b =>
            b.id === bookingId ? { ...b, status: newStatus, updatedAt: new Date().toISOString() } : b
        );
        setBookings(updatedBookings);
        localStorage.setItem('bookings', JSON.stringify(updatedBookings));
        toast.success('تم تحديث حالة الحجز بنجاح');
    };

    // Content management functions
    const handleEditContent = (sectionKey) => {
        if (sectionKey === 'hero') {
            setShowHeroModal(true);
            return;
        }

        // Handle individual hero slides
        if (sectionKey.startsWith('hero-slide-')) {
            const slideId = parseInt(sectionKey.replace('hero-slide-', ''));
            const slide = siteContent.hero?.slides?.find(s => s.id === slideId);
            if (slide) {
                setEditingContent({ key: sectionKey, data: slide, isHeroSlide: true });
                setShowContentModal(true);
            }
            return;
        }

        // Handle nested sections for About page
        if (sectionKey.startsWith('about')) {
            const aboutSections = {
                'aboutHeader': siteContent.about?.header,
                'aboutStory': siteContent.about?.story,
                'aboutMyBreak': siteContent.about?.myBreakSection,
                'aboutGhassanko': siteContent.about?.ghassankoSection,
                'aboutValues': siteContent.about?.values,
                'aboutCTA': siteContent.about?.cta
            };
            setEditingContent({ key: sectionKey, data: aboutSections[sectionKey] });
        } else {
            setEditingContent({ key: sectionKey, data: siteContent[sectionKey] });
        }
        setShowContentModal(true);
    };

    const handleSaveContent = (sectionKey, contentData) => {
        let updatedContent;

        // Handle individual hero slides
        if (sectionKey.startsWith('hero-slide-')) {
            const slideId = parseInt(sectionKey.replace('hero-slide-', ''));
            const updatedSlides = siteContent.hero?.slides?.map(slide =>
                slide.id === slideId ? { ...slide, ...contentData } : slide
            ) || [];

            updatedContent = {
                ...siteContent,
                hero: {
                    ...siteContent.hero,
                    slides: updatedSlides
                }
            };
        }
        // Handle nested sections for About page
        else if (sectionKey.startsWith('about') && sectionKey !== 'about') {
            const aboutSectionMap = {
                'aboutHeader': 'header',
                'aboutStory': 'story',
                'aboutMyBreak': 'myBreakSection',
                'aboutGhassanko': 'ghassankoSection',
                'aboutValues': 'values',
                'aboutCTA': 'cta'
            };

            const aboutSubSection = aboutSectionMap[sectionKey];
            updatedContent = {
                ...siteContent,
                about: {
                    ...siteContent.about,
                    [aboutSubSection]: contentData
                }
            };
        } else {
            updatedContent = {
                ...siteContent,
                [sectionKey]: contentData
            };
        }

        setSiteContent(updatedContent);
        localStorage.setItem('siteContent', JSON.stringify(updatedContent));
        toast.success('تم تحديث المحتوى بنجاح');
        setShowContentModal(false);
        setEditingContent(null);
    };

    const handleSaveHeroSlides = (slides) => {
        const updatedContent = {
            ...siteContent,
            hero: { slides }
        };
        setSiteContent(updatedContent);
        localStorage.setItem('siteContent', JSON.stringify(updatedContent));
        toast.success('تم تحديث Hero slides بنجاح');
        setShowHeroModal(false);
    };

    if (!isAdmin) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl text-red-500 mb-4">🚫</div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">غير مصرح لك بالوصول</h1>
                    <p className="text-gray-600 mb-4">هذه الصفحة مخصصة للمديرين فقط</p>
                    <button
                        onClick={() => navigate('/')}
                        className="btn-primary"
                    >
                        العودة للصفحة الرئيسية
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-lg shadow-lg p-6 mb-8"
                >
                    <div className="flex justify-between items-center">
                        <h1 className="text-3xl font-bold text-gray-900">لوحة التحكم</h1>
                        <button
                            onClick={logout}
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                        >
                            تسجيل خروج
                        </button>
                    </div>
                </motion.div>

                {/* Tabs */}
                <div className="bg-white rounded-lg shadow-lg mb-8">
                    <div className="border-b border-gray-200">
                        <nav className="flex space-x-8 space-x-reverse px-6">
                            <button
                                onClick={() => setActiveTab('products')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'products'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                إدارة المنتجات
                            </button>
                            <button
                                onClick={() => setActiveTab('categories')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'categories'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                إدارة الفئات
                            </button>
                            <button
                                onClick={() => setActiveTab('users')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'users'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                المستخدمين
                            </button>
                            <button
                                onClick={() => setActiveTab('bookings')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'bookings'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                الحجوزات
                            </button>
                            <button
                                onClick={() => setActiveTab('content')}
                                className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'content'
                                    ? 'border-primary text-primary'
                                    : 'border-transparent text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                إدارة المحتوى
                            </button>
                        </nav>
                    </div>

                    <div className="p-6">
                        {activeTab === 'products' && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-between items-center">
                                    <h2 className="text-xl font-semibold text-gray-900">المنتجات</h2>
                                    <button
                                        onClick={handleAddProduct}
                                        className="btn-primary"
                                    >
                                        إضافة منتج جديد
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {products.map((product) => (
                                        <div key={product.id} className="bg-gray-50 rounded-lg p-4">
                                            <img
                                                src={product.images[0]}
                                                alt={product.name}
                                                className="w-full h-48 object-cover rounded-lg mb-4"
                                            />
                                            <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                                            <p className="text-gray-600 text-sm mb-2">{product.category}</p>
                                            <p className="text-primary font-bold mb-4">{product.price} جنيه</p>
                                            <div className="flex space-x-2 space-x-reverse">
                                                <button
                                                    onClick={() => handleEditProduct(product)}
                                                    className="flex-1 bg-blue-500 text-white px-3 py-2 rounded text-sm hover:bg-blue-600 transition-colors"
                                                >
                                                    تعديل
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteProduct(product.id)}
                                                    className="flex-1 bg-red-500 text-white px-3 py-2 rounded text-sm hover:bg-red-600 transition-colors"
                                                >
                                                    حذف
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'categories' && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-between items-center">
                                    <h2 className="text-xl font-semibold text-gray-900">الفئات</h2>
                                    <button
                                        onClick={handleAddCategory}
                                        className="btn-primary"
                                    >
                                        إضافة فئة جديدة
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {categories.map((category) => {
                                        const categoryProductsCount = products.filter(p => p.category === category).length;
                                        return (
                                            <div key={category} className="bg-gray-50 rounded-lg p-6">
                                                <h3 className="font-semibold text-gray-900 mb-2 text-lg">{category}</h3>
                                                <p className="text-gray-600 text-sm mb-4">
                                                    {categoryProductsCount} منتج في هذه الفئة
                                                </p>
                                                <div className="flex space-x-2 space-x-reverse">
                                                    <button
                                                        onClick={() => handleEditCategory(category)}
                                                        className="flex-1 bg-blue-500 text-white px-3 py-2 rounded text-sm hover:bg-blue-600 transition-colors"
                                                    >
                                                        تعديل
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteCategory(category)}
                                                        className="flex-1 bg-red-500 text-white px-3 py-2 rounded text-sm hover:bg-red-600 transition-colors"
                                                        disabled={categories.length <= 1}
                                                    >
                                                        حذف
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'users' && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-6"
                            >
                                <h2 className="text-xl font-semibold text-gray-900">المستخدمين المسجلين</h2>

                                {users.length === 0 ? (
                                    <p className="text-gray-500 text-center py-8">لا يوجد مستخدمين مسجلين</p>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        الاسم
                                                    </th>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        البريد الإلكتروني
                                                    </th>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        رقم الهاتف
                                                    </th>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        تاريخ التسجيل
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200">
                                                {users.map((user) => (
                                                    <tr key={user.id}>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                            {user.name}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                            {user.email}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                            {user.phone}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                            {new Date(user.createdAt).toLocaleDateString('ar-EG')}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {activeTab === 'bookings' && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-6"
                            >
                                <h2 className="text-xl font-semibold text-gray-900">الحجوزات</h2>

                                {bookings.length === 0 ? (
                                    <p className="text-gray-500 text-center py-8">لا توجد حجوزات</p>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        المنتج
                                                    </th>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        العميل
                                                    </th>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        رقم الهاتف
                                                    </th>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        الرسالة
                                                    </th>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        الحالة
                                                    </th>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        تاريخ الحجز
                                                    </th>
                                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        الإجراءات
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200">
                                                {bookings.map((booking) => (
                                                    <tr key={booking.id}>
                                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                            {booking.items ? (
                                                                <div className="space-y-1">
                                                                    {booking.items.map((item, index) => (
                                                                        <div key={index} className="text-xs">
                                                                            {item.productName} × {item.quantity}
                                                                        </div>
                                                                    ))}
                                                                    <div className="text-xs text-primary font-semibold">
                                                                        المجموع: {booking.totalItems} قطعة
                                                                    </div>
                                                                </div>
                                                            ) : (
                                                                booking.productName
                                                            )}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                            <div>
                                                                <div className="font-medium">{booking.customerName}</div>
                                                                {booking.customerEmail && (
                                                                    <div className="text-xs text-gray-400">{booking.customerEmail}</div>
                                                                )}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                            {booking.phone}
                                                        </td>
                                                        <td className="px-6 py-4 text-sm text-gray-500 max-w-xs">
                                                            <div className="space-y-1">
                                                                {booking.address && (
                                                                    <div className="text-xs">
                                                                        <span className="font-medium">العنوان:</span> {booking.address}
                                                                    </div>
                                                                )}
                                                                {booking.message && (
                                                                    <div className="text-xs">
                                                                        <span className="font-medium">ملاحظات:</span> {booking.message}
                                                                    </div>
                                                                )}
                                                                {!booking.address && !booking.message && 'لا توجد ملاحظات'}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <select
                                                                value={booking.status || 'pending'}
                                                                onChange={(e) => handleUpdateBookingStatus(booking.id, e.target.value)}
                                                                className="text-sm border border-gray-300 rounded px-2 py-1"
                                                            >
                                                                <option value="pending">في الانتظار</option>
                                                                <option value="confirmed">مؤكد</option>
                                                                <option value="completed">مكتمل</option>
                                                                <option value="cancelled">ملغي</option>
                                                            </select>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                            <div>
                                                                <div>{new Date(booking.createdAt).toLocaleDateString('ar-EG')}</div>
                                                                {booking.totalPrice && (
                                                                    <div className="text-xs text-primary font-semibold">
                                                                        {new Intl.NumberFormat('ar-EG').format(booking.totalPrice)} جنيه
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                            <button
                                                                onClick={() => handleDeleteBooking(booking.id)}
                                                                className="text-red-600 hover:text-red-900 transition-colors"
                                                            >
                                                                حذف
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {activeTab === 'content' && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="space-y-6"
                            >
                                <h2 className="text-xl font-semibold text-gray-900">إدارة محتوى الموقع</h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {/* Hero Slides - Individual Cards */}
                                    {siteContent.hero?.slides?.map((slide, index) => (
                                        <div key={slide.id} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="font-semibold text-gray-900 flex items-center">
                                                    <span className="text-blue-600 mr-2">🎠</span>
                                                    Hero Slide {index + 1}
                                                </h3>
                                                <button
                                                    onClick={() => handleEditContent(`hero-slide-${slide.id}`)}
                                                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                                >
                                                    تعديل
                                                </button>
                                            </div>
                                            <div className="space-y-2 text-sm text-gray-600">
                                                <p><strong>العنوان:</strong> {slide.title}</p>
                                                <p><strong>العنوان الفرعي:</strong> {slide.subtitle ? slide.subtitle.substring(0, 30) + '...' : 'لا يوجد'}</p>
                                                <p><strong>نص الزر:</strong> {slide.buttonText}</p>
                                            </div>
                                            {slide.backgroundImage && (
                                                <img
                                                    src={slide.backgroundImage}
                                                    alt={`Hero Slide ${index + 1}`}
                                                    className="w-full h-20 object-cover rounded mt-3"
                                                />
                                            )}
                                        </div>
                                    )) || (
                                            <div className="bg-gray-50 rounded-lg p-6">
                                                <h3 className="font-semibold text-gray-900">القسم الرئيسي (Hero)</h3>
                                                <p className="text-gray-500 text-sm mt-2">لا توجد slides</p>
                                            </div>
                                        )}

                                    {/* Add Hero Slide Button */}
                                    <div className="bg-gray-50 rounded-lg p-6 border-2 border-dashed border-gray-300 flex items-center justify-center">
                                        <button
                                            onClick={() => setShowHeroModal(true)}
                                            className="text-gray-600 hover:text-gray-800 text-center"
                                        >
                                            <div className="text-3xl mb-2">➕</div>
                                            <div className="text-sm font-medium">إدارة Hero Slides</div>
                                        </button>
                                    </div>

                                    {/* About Page Sections - Individual Cards */}
                                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900 flex items-center">
                                                <span className="text-green-600 mr-2">📋</span>
                                                من نحن - الهيدر
                                            </h3>
                                            <button
                                                onClick={() => handleEditContent('aboutHeader')}
                                                className="text-green-600 hover:text-green-800 text-sm font-medium"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>العنوان:</strong> {siteContent.about?.header?.title}</p>
                                            <p><strong>العنوان الفرعي:</strong> {siteContent.about?.header?.subtitle ? siteContent.about.header.subtitle.substring(0, 30) + '...' : 'لا يوجد'}</p>
                                            <p><strong>الوصف:</strong> {siteContent.about?.header?.description ? siteContent.about.header.description.substring(0, 40) + '...' : 'لا يوجد'}</p>
                                        </div>
                                    </div>

                                    <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-lg p-6 border border-purple-200">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900 flex items-center">
                                                <span className="text-purple-600 mr-2">📖</span>
                                                من نحن - قصتنا
                                            </h3>
                                            <button
                                                onClick={() => handleEditContent('aboutStory')}
                                                className="text-purple-600 hover:text-purple-800 text-sm font-medium"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>العنوان:</strong> {siteContent.about?.story?.title}</p>
                                            <p><strong>المحتوى:</strong> {siteContent.about?.story?.content ? siteContent.about.story.content.substring(0, 50) + '...' : 'لا يوجد'}</p>
                                        </div>
                                        {siteContent.about?.story?.image && (
                                            <img
                                                src={siteContent.about.story.image}
                                                alt="Story"
                                                className="w-full h-20 object-cover rounded mt-3"
                                            />
                                        )}
                                    </div>

                                    <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-6 border border-orange-200">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900 flex items-center">
                                                <span className="text-orange-600 mr-2">🛋️</span>
                                                من نحن - ماي بريك
                                            </h3>
                                            <button
                                                onClick={() => handleEditContent('aboutMyBreak')}
                                                className="text-orange-600 hover:text-orange-800 text-sm font-medium"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>العنوان:</strong> {siteContent.about?.myBreakSection?.title}</p>
                                            <p><strong>العنوان الفرعي:</strong> {siteContent.about?.myBreakSection?.subtitle}</p>
                                            <p><strong>الوصف:</strong> {siteContent.about?.myBreakSection?.description ? siteContent.about.myBreakSection.description.substring(0, 40) + '...' : 'لا يوجد'}</p>
                                        </div>
                                        {siteContent.about?.myBreakSection?.image && (
                                            <img
                                                src={siteContent.about.myBreakSection.image}
                                                alt="My Break"
                                                className="w-full h-20 object-cover rounded mt-3"
                                            />
                                        )}
                                    </div>

                                    <div className="bg-gradient-to-br from-red-50 to-rose-50 rounded-lg p-6 border border-red-200">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900 flex items-center">
                                                <span className="text-red-600 mr-2">🪑</span>
                                                من نحن - غسانكو
                                            </h3>
                                            <button
                                                onClick={() => handleEditContent('aboutGhassanko')}
                                                className="text-red-600 hover:text-red-800 text-sm font-medium"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>العنوان:</strong> {siteContent.about?.ghassankoSection?.title}</p>
                                            <p><strong>العنوان الفرعي:</strong> {siteContent.about?.ghassankoSection?.subtitle}</p>
                                            <p><strong>الوصف:</strong> {siteContent.about?.ghassankoSection?.description ? siteContent.about.ghassankoSection.description.substring(0, 40) + '...' : 'لا يوجد'}</p>
                                        </div>
                                        {siteContent.about?.ghassankoSection?.image && (
                                            <img
                                                src={siteContent.about.ghassankoSection.image}
                                                alt="Ghassanko"
                                                className="w-full h-20 object-cover rounded mt-3"
                                            />
                                        )}
                                    </div>

                                    <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-lg p-6 border border-teal-200">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900 flex items-center">
                                                <span className="text-teal-600 mr-2">⭐</span>
                                                من نحن - القيم
                                            </h3>
                                            <button
                                                onClick={() => handleEditContent('aboutValues')}
                                                className="text-teal-600 hover:text-teal-800 text-sm font-medium"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>العنوان:</strong> {siteContent.about?.values?.title}</p>
                                            <p><strong>العنوان الفرعي:</strong> {siteContent.about?.values?.subtitle ? siteContent.about.values.subtitle.substring(0, 30) + '...' : 'لا يوجد'}</p>
                                            <div className="text-xs">
                                                <p>• الجودة: {siteContent.about?.values?.items?.quality?.title}</p>
                                                <p>• الراحة: {siteContent.about?.values?.items?.comfort?.title}</p>
                                                <p>• الابتكار: {siteContent.about?.values?.items?.innovation?.title}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-lg p-6 border border-pink-200">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900 flex items-center">
                                                <span className="text-pink-600 mr-2">🎯</span>
                                                من نحن - الدعوة للعمل
                                            </h3>
                                            <button
                                                onClick={() => handleEditContent('aboutCTA')}
                                                className="text-pink-600 hover:text-pink-800 text-sm font-medium"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>العنوان:</strong> {siteContent.about?.cta?.title}</p>
                                            <p><strong>الوصف:</strong> {siteContent.about?.cta?.description ? siteContent.about.cta.description.substring(0, 40) + '...' : 'لا يوجد'}</p>
                                            <p><strong>نص الزر الأساسي:</strong> {siteContent.about?.cta?.buttonText}</p>
                                            <p><strong>نص الزر الثانوي:</strong> {siteContent.about?.cta?.secondaryButtonText}</p>
                                        </div>
                                    </div>

                                    {/* My Break Section */}
                                    <div className="bg-gray-50 rounded-lg p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900">قسم ماي بريك</h3>
                                            <button
                                                onClick={() => handleEditContent('myBreak')}
                                                className="text-blue-600 hover:text-blue-800 text-sm"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>العنوان:</strong> {siteContent.myBreak?.title}</p>
                                            <p><strong>العنوان الفرعي:</strong> {siteContent.myBreak?.subtitle}</p>
                                            <p><strong>الوصف:</strong> {siteContent.myBreak?.description ? siteContent.myBreak.description.substring(0, 50) + '...' : 'لا يوجد'}</p>
                                        </div>
                                        {siteContent.myBreak?.image && (
                                            <img
                                                src={siteContent.myBreak.image}
                                                alt="My Break"
                                                className="w-full h-20 object-cover rounded mt-3"
                                            />
                                        )}
                                    </div>

                                    {/* Ghassanko Section */}
                                    <div className="bg-gray-50 rounded-lg p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900">قسم غسانكو</h3>
                                            <button
                                                onClick={() => handleEditContent('ghassanko')}
                                                className="text-blue-600 hover:text-blue-800 text-sm"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>العنوان:</strong> {siteContent.ghassanko?.title}</p>
                                            <p><strong>العنوان الفرعي:</strong> {siteContent.ghassanko?.subtitle}</p>
                                            <p><strong>الوصف:</strong> {siteContent.ghassanko?.description ? siteContent.ghassanko.description.substring(0, 50) + '...' : 'لا يوجد'}</p>
                                        </div>
                                        {siteContent.ghassanko?.image && (
                                            <img
                                                src={siteContent.ghassanko.image}
                                                alt="Ghassanko"
                                                className="w-full h-20 object-cover rounded mt-3"
                                            />
                                        )}
                                    </div>

                                    {/* About Section */}
                                    <div className="bg-gray-50 rounded-lg p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900">صفحة من نحن</h3>
                                            <button
                                                onClick={() => handleEditContent('about')}
                                                className="text-blue-600 hover:text-blue-800 text-sm"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>العنوان:</strong> {siteContent.about?.title}</p>
                                            <p><strong>العنوان الفرعي:</strong> {siteContent.about?.subtitle}</p>
                                            <p><strong>الوصف:</strong> {siteContent.about?.description ? siteContent.about.description.substring(0, 40) + '...' : 'لا يوجد'}</p>
                                            <p><strong>القصة:</strong> {siteContent.about?.story ? siteContent.about.story.substring(0, 40) + '...' : 'لا يوجد'}</p>
                                            <p><strong>الرؤية:</strong> {siteContent.about?.vision ? siteContent.about.vision.substring(0, 40) + '...' : 'لا يوجد'}</p>
                                            <p><strong>المهمة:</strong> {siteContent.about?.mission ? siteContent.about.mission.substring(0, 40) + '...' : 'لا يوجد'}</p>
                                        </div>
                                        {siteContent.about?.image && (
                                            <img
                                                src={siteContent.about.image}
                                                alt="About"
                                                className="w-full h-20 object-cover rounded mt-3"
                                            />
                                        )}
                                    </div>

                                    {/* Contact Section */}
                                    <div className="bg-gray-50 rounded-lg p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900">صفحة التواصل</h3>
                                            <button
                                                onClick={() => handleEditContent('contact')}
                                                className="text-blue-600 hover:text-blue-800 text-sm"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>العنوان:</strong> {siteContent.contact?.title}</p>
                                            <p><strong>العنوان الفرعي:</strong> {siteContent.contact?.subtitle}</p>
                                            <p><strong>الوصف:</strong> {siteContent.contact?.description ? siteContent.contact.description.substring(0, 40) + '...' : 'لا يوجد'}</p>
                                            <p><strong>الهاتف:</strong> {siteContent.contact?.phone}</p>
                                            <p><strong>البريد:</strong> {siteContent.contact?.email}</p>
                                            <p><strong>العنوان:</strong> {siteContent.contact?.address}</p>
                                            <p><strong>ساعات العمل:</strong> {siteContent.contact?.workingHours}</p>
                                        </div>
                                    </div>

                                    {/* Header Section */}
                                    <div className="bg-gray-50 rounded-lg p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900">الهيدر (شريط التنقل)</h3>
                                            <button
                                                onClick={() => handleEditContent('header')}
                                                className="text-blue-600 hover:text-blue-800 text-sm"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>نص اللوجو:</strong> {siteContent.header?.logoText}</p>
                                            <p><strong>عرض النص:</strong> {siteContent.header?.showLogoText ? 'نعم' : 'لا'}</p>
                                            <p><strong>عرض الصورة:</strong> {siteContent.header?.showLogoImage ? 'نعم' : 'لا'}</p>
                                        </div>
                                        {siteContent.header?.logoImage && (
                                            <img
                                                src={siteContent.header.logoImage}
                                                alt="Logo"
                                                className="w-full h-20 object-contain rounded mt-3 bg-white"
                                            />
                                        )}
                                    </div>

                                    {/* Footer Section */}
                                    <div className="bg-gray-50 rounded-lg p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900">الفوتر</h3>
                                            <button
                                                onClick={() => handleEditContent('footer')}
                                                className="text-blue-600 hover:text-blue-800 text-sm"
                                            >
                                                تعديل
                                            </button>
                                        </div>
                                        <div className="space-y-2 text-sm text-gray-600">
                                            <p><strong>الوصف:</strong> {siteContent.footer?.description ? siteContent.footer.description.substring(0, 50) + '...' : 'لا يوجد'}</p>
                                            <p><strong>الهاتف:</strong> {siteContent.footer?.phone}</p>
                                            <p><strong>البريد:</strong> {siteContent.footer?.email}</p>
                                            <p><strong>العنوان:</strong> {siteContent.footer?.address}</p>
                                        </div>
                                        <div className="flex items-center space-x-2 space-x-reverse mt-3">
                                            <span className="text-xs text-gray-500">روابط السوشال ميديا:</span>
                                            <div className="flex space-x-1 space-x-reverse">
                                                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                                                <div className="w-4 h-4 bg-pink-500 rounded"></div>
                                                <div className="w-4 h-4 bg-green-500 rounded"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>

            {/* Product Modal */}
            <ProductModal
                isOpen={showModal}
                product={editingProduct}
                categories={categories}
                onSave={handleSaveProduct}
                onClose={() => {
                    setShowModal(false);
                    setEditingProduct(null);
                }}
            />

            {/* Category Modal */}
            <CategoryModal
                isOpen={showCategoryModal}
                category={editingCategory}
                onSave={handleSaveCategory}
                onClose={() => {
                    setShowCategoryModal(false);
                    setEditingCategory(null);
                }}
            />

            {/* Content Modal */}
            <ContentModal
                isOpen={showContentModal}
                content={editingContent}
                onSave={handleSaveContent}
                onClose={() => {
                    setShowContentModal(false);
                    setEditingContent(null);
                }}
            />

            {/* Hero Slides Modal */}
            <HeroSlidesModal
                isOpen={showHeroModal}
                slides={siteContent.hero?.slides || []}
                onSave={handleSaveHeroSlides}
                onClose={() => setShowHeroModal(false)}
            />
        </div>
    );
};

// Product Modal Component with File Upload
const ProductModal = ({ isOpen, product, categories, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        name: product?.name || '',
        category: product?.category || categories[0] || 'My Break',
        type: product?.type || 'sofa',
        price: product?.price || '',
        description: product?.description || '',
        featured: product?.featured || false
    });

    const [imagePreview, setImagePreview] = useState(product?.images || []);

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || '',
                category: product.category || categories[0] || 'My Break',
                type: product.type || 'sofa',
                price: product.price || '',
                description: product.description || '',
                featured: product.featured || false
            });
            setImagePreview(product.images || []);
        } else {
            setFormData({
                name: '',
                category: categories[0] || 'My Break',
                type: 'sofa',
                price: '',
                description: '',
                featured: false
            });
            setImagePreview([]);
        }

    }, [product, categories]);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);


        // Create preview URLs
        const previewUrls = files.map(file => URL.createObjectURL(file));
        setImagePreview(previewUrls);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.price || !formData.description) {
            toast.error('يرجى ملء جميع الحقول المطلوبة');
            return;
        }

        // In a real app, you would upload images to a server here
        // For now, we'll use the preview URLs or existing images
        const images = imagePreview.length > 0 ? imagePreview : ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'];

        onSave({
            ...formData,
            images: images
        });
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={product ? 'تعديل المنتج' : 'إضافة منتج جديد'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        اسم المنتج *
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="input-field"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        الفئة *
                    </label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="input-field"
                    >
                        {categories.map(category => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        السعر *
                    </label>
                    <input
                        type="text"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        className="input-field"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        الوصف *
                    </label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                        className="input-field"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        صور المنتج
                    </label>
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImageChange}
                        className="input-field"
                    />
                    {imagePreview.length > 0 && (
                        <div className="mt-2 grid grid-cols-3 gap-2">
                            {imagePreview.map((url, index) => (
                                <img
                                    key={index}
                                    src={url}
                                    alt={`Preview ${index + 1}`}
                                    className="w-full h-20 object-cover rounded border"
                                />
                            ))}
                        </div>
                    )}
                </div>

                <div className="flex items-center">
                    <input
                        type="checkbox"
                        name="featured"
                        checked={formData.featured}
                        onChange={handleChange}
                        className="ml-2"
                    />
                    <label className="text-sm font-medium text-gray-700">
                        منتج مميز
                    </label>
                </div>

                <div className="flex space-x-3 space-x-reverse pt-4">
                    <button
                        type="submit"
                        className="flex-1 btn-primary"
                    >
                        {product ? 'تحديث' : 'إضافة'}
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 btn-secondary"
                    >
                        إلغاء
                    </button>
                </div>
            </form>
        </Modal>
    );
};

// Category Modal Component
const CategoryModal = ({ isOpen, category, onSave, onClose }) => {
    const [categoryName, setCategoryName] = useState(category || '');

    useEffect(() => {
        setCategoryName(category || '');
    }, [category]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(categoryName);
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={category ? 'تعديل الفئة' : 'إضافة فئة جديدة'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        اسم الفئة *
                    </label>
                    <input
                        type="text"
                        value={categoryName}
                        onChange={(e) => setCategoryName(e.target.value)}
                        className="input-field"
                        placeholder="مثال: أثاث المكتب"
                        required
                    />
                </div>

                <div className="flex space-x-3 space-x-reverse pt-4">
                    <button
                        type="submit"
                        className="flex-1 btn-primary"
                    >
                        {category ? 'تحديث' : 'إضافة'}
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 btn-secondary"
                    >
                        إلغاء
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default Dashboard;