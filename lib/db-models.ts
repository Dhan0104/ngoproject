import type { ObjectId } from "mongodb"

export interface User {
  _id?: ObjectId
  name: string
  email: string
  password: string
  role: "user" | "ngo" | "admin"
  avatar?: string
  bio?: string
  createdAt: Date
  updatedAt: Date
}

export interface NGO {
  _id?: ObjectId
  ngoName: string
  email: string
  password: string
  registrationNumber: string
  registrationDate: string
  category: string
  subcategory?: string
  address: string
  phone: string
  mission?: string
  logo?: string
  photos?: string[]
  legalStatus?: string
  documents?: string[]
  contactPerson: {
    fullName: string
    position: string
    phone: string
    email: string
    address: string
  }
  isApproved: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Post {
  _id?: ObjectId
  authorId: ObjectId
  authorType: "user" | "ngo"
  authorName: string
  authorAvatar?: string
  content: string
  images?: string[]
  likes: ObjectId[]
  likesCount: number
  commentsCount: number
  createdAt: Date
  updatedAt: Date
}

export interface Comment {
  _id?: ObjectId
  postId: ObjectId
  authorId: ObjectId
  authorType: "user" | "ngo"
  authorName: string
  authorAvatar?: string
  content: string
  createdAt: Date
}

export interface EventId {
  _id?: ObjectId
  ngoId: ObjectId
  ngoName: string
  title: string
  description: string
  date: string
  location: string
  category: string
  image?: string
  attendees: ObjectId[]
  createdAt: Date
}

export interface Donation {
  _id?: ObjectId
  userId: ObjectId
  userName: string
  ngoId: ObjectId
  ngoName: string
  amount: number
  message?: string
  status: "pending" | "completed" | "failed"
  createdAt: Date
}
