const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const validateRequest = require('../middlewares/validate');
const cacheResponse = require('../middlewares/cacheMiddleware');
const { authenticate } = require('../middlewares/auth');
const { postValidator } = require('../validators/post.validators');

router.get('/', cacheResponse((req) => `posts:list:${JSON.stringify(req.query)}`, 90), postController.getAllPosts);
router.get('/:id', cacheResponse((req) => `posts:item:${req.params.id}`, 90), postController.getPostById);
router.post('/', authenticate, postValidator, validateRequest, postController.createPost);
router.put('/:id', authenticate, postValidator, validateRequest, postController.updatePost);
router.delete('/:id', authenticate, postController.deletePost);

module.exports = router;
