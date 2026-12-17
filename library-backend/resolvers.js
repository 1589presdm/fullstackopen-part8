const Author = require("./models/author");
const Book = require("./models/book");
const { GraphQLError } = require("graphql");

const resolvers = {
  Query: {
    authorCount: () => Author.countDocuments(),
    bookCount: () => Book.countDocuments(),
    allBooks: (root, args) => {
      const filter = {};

      if (args.genre) {
        filter.genres = args.genre;
      }

      return Book.find(filter).exec();
    },

    allAuthors: () => {
      return Author.find({});
    },

    findAuthor: async (root, args) => {
      let author = await Author.findOne({ name: args.name });
      return author;
    },
  },

  Book: {
    author: async (root) => {
      return Author.findById(root.author);
    },
  },

  Mutation: {
    addBook: async (root, args) => {
      let author = await Author.findOne({ name: args.author });
      if (!author) {
        author = new Author({ name: args.author });
        await author.save();
      }

      const book = new Book({
        title: args.title,
        published: args.published,
        genres: args.genres,
        author: author._id,
      });

      return book.save();
    },
    editAuthor: async (root, args) => {
      let author = await Author.findOneAndUpdate(
        { name: args.name },
        { born: args.setBornTo },
        { new: true },
      );

      return author;
    },
  },
};

module.exports = resolvers;
