import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Link as LinkIcon,
  Image,
  Code,
  Undo,
  Redo,
  MoreHorizontal,
  Save,
  Clock,
  MessageSquare,
  Users,
  Eye,
  Download,
  Share2,
  ChevronLeft,
} from 'lucide-react';
import { mockDocuments, mockUsers } from '../../data/mockData';
import { toast } from 'sonner';

export default function DocumentEditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const document = mockDocuments.find(d => d.id === id) || mockDocuments[0];
  
  const [content, setContent] = useState(`# ${document.title}

## Introduction
This is a collaborative document with real-time editing capabilities. Multiple users can work together seamlessly.

### Key Features
- Real-time collaboration with live cursors
- Version history and restore
- Comments and mentions
- Rich text editing

## Content Section
Write your content here. You can format text, add images, create tables, and much more...`);
  
  const [isCollaboratorsOpen, setIsCollaboratorsOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [activeUsers] = useState(document.collaborators);

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast.success('Document saved successfully!');
  };

  const toolbarButtons = [
    { icon: Bold, label: 'Bold', action: 'bold' },
    { icon: Italic, label: 'Italic', action: 'italic' },
    { icon: List, label: 'Bullet List', action: 'list' },
    { icon: ListOrdered, label: 'Numbered List', action: 'orderedList' },
    { icon: LinkIcon, label: 'Insert Link', action: 'link' },
    { icon: Image, label: 'Insert Image', action: 'image' },
    { icon: Code, label: 'Code Block', action: 'code' },
  ];

  return (
    <Layout>
      <div className="h-full flex flex-col bg-gray-50 dark:bg-gray-900">
        {/* Document Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <button
                onClick={() => navigate('/dashboard')}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
              <input
                type="text"
                defaultValue={document.title}
                className="text-lg font-semibold bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white flex-1 min-w-0"
              />
              {isSaving ? (
                <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full"
                  />
                  Saving...
                </span>
              ) : (
                <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  Saved
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Active Collaborators */}
              <div className="relative">
                <button
                  onClick={() => setIsCollaboratorsOpen(!isCollaboratorsOpen)}
                  className="flex -space-x-2 hover:opacity-80 transition-opacity"
                >
                  {activeUsers.map((user) => (
                    <motion.img
                      key={user.id}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-full border-2 border-white dark:border-gray-800"
                      title={user.name}
                    />
                  ))}
                  <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white dark:border-gray-800 flex items-center justify-center">
                    <span className="text-xs text-white font-medium">+3</span>
                  </div>
                </button>

                {/* Collaborators Dropdown */}
                <AnimatePresence>
                  {isCollaboratorsOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsCollaboratorsOpen(false)}
                      />
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50 p-4"
                      >
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                          Active now ({activeUsers.length})
                        </h4>
                        {activeUsers.map((user) => (
                          <div key={user.id} className="flex items-center gap-3 mb-3">
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="w-10 h-10 rounded-full"
                            />
                            <div className="flex-1">
                              <p className="font-medium text-gray-900 dark:text-white text-sm">
                                {user.name}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {user.role}
                              </p>
                            </div>
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          </div>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                disabled={isSaving}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                Save
              </motion.button>

              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <Share2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>

              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                <MoreHorizontal className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-2">
          <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
              <Undo className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
              <Redo className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>

            <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-2"></div>

            {toolbarButtons.map((button) => (
              <button
                key={button.action}
                title={button.label}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
              >
                <button.icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
            ))}
          </div>
        </div>

        {/* Editor Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main Editor */}
          <div className="flex-1 overflow-auto p-8">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-12 min-h-[800px]"
              >
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full min-h-[700px] bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white resize-none"
                  placeholder="Start writing..."
                />
                
                {/* Collaboration Cursors Simulation */}
                <AnimatePresence>
                  {activeUsers.slice(0, 2).map((user, index) => (
                    <motion.div
                      key={user.id}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      style={{
                        position: 'absolute',
                        top: `${100 + index * 50}px`,
                        left: `${200 + index * 100}px`,
                      }}
                      className="pointer-events-none"
                    >
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: index === 0 ? '#3B82F6' : '#10B981' }}
                      />
                      <div
                        className="mt-1 px-2 py-1 rounded text-xs text-white whitespace-nowrap"
                        style={{ backgroundColor: index === 0 ? '#3B82F6' : '#10B981' }}
                      >
                        {user.name}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </div>

          {/* Right Sidebar - Comments & Outline */}
          <motion.div
            initial={{ x: 300 }}
            animate={{ x: 0 }}
            className="w-80 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 overflow-auto hidden lg:block"
          >
            <div className="p-4">
              <div className="flex items-center gap-2 mb-4 border-b border-gray-200 dark:border-gray-700">
                <button className="flex-1 py-2 px-3 font-medium text-blue-600 dark:text-blue-400 border-b-2 border-blue-600">
                  Comments
                </button>
                <button className="flex-1 py-2 px-3 text-gray-600 dark:text-gray-400">
                  Outline
                </button>
                <button className="flex-1 py-2 px-3 text-gray-600 dark:text-gray-400">
                  Versions
                </button>
              </div>

              {/* Comments Section */}
              <div className="space-y-4">
                <button className="w-full px-4 py-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors flex items-center justify-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  New Comment
                </button>

                {/* Sample Comments */}
                {[
                  {
                    user: mockUsers[1],
                    text: 'Great progress on this section! Could we add more details about the implementation?',
                    time: '2 hours ago',
                  },
                  {
                    user: mockUsers[2],
                    text: "I've reviewed the changes. Everything looks good to me!",
                    time: '5 hours ago',
                  },
                ].map((comment, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                  >
                    <div className="flex items-start gap-3 mb-2">
                      <img
                        src={comment.user.avatar}
                        alt={comment.user.name}
                        className="w-8 h-8 rounded-full"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 dark:text-white text-sm">
                          {comment.user.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {comment.time}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {comment.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Status Bar */}
        <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-2">
          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
            <div className="flex items-center gap-4">
              <span>{content.split(' ').length} words</span>
              <span>•</span>
              <span>{content.length} characters</span>
            </div>
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <span>Reading mode</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}