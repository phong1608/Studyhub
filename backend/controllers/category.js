const Category = require('../models/category')

// get Random Integer
function getRandomInt(max) {
    return Math.floor(Math.random() * max)
}

// ================ create Category ================
exports.createCategory = async (req, res) => {
    try {
        // extract data
        const { name, description } = req.body;

        // validation
        if (!name || !description) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        const categoryDetails = await Category.create({
            name: name, description: description
        });

        res.status(200).json({
            success: true,
            message: 'Category created successfully'
        });
    }
    catch (error) {
        console.log('Error while creating Category');
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Error while creating Category',
            error: error.message
        })
    }
}


// ================ get All Category ================
exports.showAllCategories = async (req, res) => {
    try {
        // get all category from DB
        const allCategories = await Category.find({}, { name: true, description: true });

        // return response
        res.status(200).json({
            success: true,
            data: allCategories,
            message: 'All allCategories fetched successfully'
        })
    }
    catch (error) {
        console.log('Error while fetching all allCategories');
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Error while fetching all allCategories'
        })
    }
}



// ================ Get Category Page Details ================
exports.getCategoryPageDetails = async (req, res) => {
    try {
        const { categoryId } = req.body
        // console.log("PRINTING CATEGORY ID: ", categoryId);

        // Get courses for the specified category
        const selectedCategory = await Category.findOne({name:"Phát triển Web"})
            .populate({
                path: "courses",
                match: { status: "Published" },
                populate: "ratingAndReviews",
            })
            .exec()

        // console.log('selectedCategory = ', selectedCategory)
        // Handle the case when the category is not found
        if (!selectedCategory) {
            // console.log("Category not found.")
            return res.status(404).json({ success: false, message: "Category not found" })
        }



        // Handle the case when there are no courses
        if (selectedCategory.courses.length === 0) {
            // console.log("No courses found for the selected category.")
            return res.status(404).json({
                success: false,
                data: null,
                message: "No courses found for the selected category.",
            })
        }

        // Get courses for other categories
        const categoriesExceptSelected = await Category.find({
            _id: { $ne: categoryId },
        })

        let differentCategory = await Category.findOne(
            categoriesExceptSelected[getRandomInt(categoriesExceptSelected.length)]
                ._id
        )
            .populate({
                path: "courses",
                match: { status: "Published" },
            })
            .exec()

        //console.log("Different COURSE", differentCategory)
        // Get top-selling courses across all categories
        const allCategories = await Category.find()
            .populate({
                path: "courses",
                match: { status: "Published" },
                populate: {
                    path: "instructor",
                },
            })
            .exec()

        const allCourses = allCategories.flatMap((category) => category.courses)
        const mostSellingCourses = allCourses
            .slice(0, 10)

        // console.log("mostSellingCourses COURSE", mostSellingCourses)
        res.status(200).json({
            success: true,
            data: {
                selectedCategory,
                differentCategory,
                mostSellingCourses,
            },
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        })
    }
}


// ================ Add Mock Category Data ================
exports.addMockCategories = async (req, res) => {
    try {
        const mockCategories = [
            {
                name: "Phát triển Web",
                description: "Học cách xây dựng các trang web hiện đại và đáp ứng với HTML, CSS, JavaScript và các framework phổ biến"
            },
            {
                name: "Phát triển Ứng dụng Di động",
                description: "Tạo các ứng dụng di động cho iOS và Android sử dụng React Native, Flutter hoặc Swift"
            },
            {
                name: "Khoa học dữ liệu",
                description: "Khám phá phân tích dữ liệu, học máy và AI với Python và các công cụ nâng cao"
            },
            {
                name: "Thiết kế UI/UX ",
                description: "Thiết kế giao diện người dùng đẹp và trực quan cho các ứng dụng web và di động"
            },
            {
                name: "Điện toán đám mây",
                description: "Tìm hiểu về AWS, Azure và Google Cloud để triển khai và quản lý các ứng dụng đám mây"
            },
            {
                name: "DevOps & Quản lý Hạ tầng",
                description: "Tìm hiểu về Docker, Kubernetes, CI/CD pipelines và quản lý hạ tầng"
            }
        ];

        // Check if categories already exist
        const existingCount = await Category.countDocuments();
        if (existingCount > 0) {
            return res.status(400).json({
                success: false,
                message: "Categories already exist in the database"
            });
        }

        // Create mock categories
        const createdCategories = await Category.insertMany(mockCategories);

        res.status(201).json({
            success: true,
            message: `${createdCategories.length} mock categories added successfully`,
            data: createdCategories
        });
    } catch (error) {
        console.log('Error while adding mock categories');
        console.log(error);
        res.status(500).json({
            success: false,
            message: 'Error while adding mock categories',
            error: error.message
        });
    }
}