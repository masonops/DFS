"use client"

import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { 
  Calculator, Mail, FileText, Users, LayoutDashboard, LifeBuoy, LogOut, 
  ShieldCheck, Briefcase, Loader2, Settings2, Plus, Menu, X, TrendingUp, 
  DollarSign, AlertCircle, Clock, CheckCircle2, ChevronRight, Search, 
  Bell, Trash2, Send, FileCheck, PackageSearch, Download, Check,
  Building2, Phone, MapPin, Globe, Edit3, Save, Eye, Copy, ChevronDown,
  BarChart3, PieChart, ArrowUpRight, ArrowDownRight, Calendar, Filter,
  MoreHorizontal, Star, Archive, RefreshCw, Inbox, SendHorizontal,
  Paperclip, Bold, Italic, Link, List, Image as ImageIcon, Smile,
  UserPlus, Tag, Hash, ExternalLink, Truck, Package, CreditCard,
  Palette, Moon, Sun, Monitor, Upload, FileJson, FileCode, Wrench,
  Database, Server, Wifi, WifiOff, AlertTriangle, Gift, Cake, Ticket,
  GripVertical, Move, ChevronUp, Maximize2, Minimize2, UserCog, 
  Camera, Lock, Unlock, Key, Shield, Activity, Zap, Target, Award, Layers
} from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from "@/components/ui/dropdown-menu"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { motion, AnimatePresence, Reorder } from "framer-motion"
import { 
  DndContext, 
  closestCenter, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragEndEvent 
} from '@dnd-kit/core'
import { 
  arrayMove, 
  SortableContext, 
  sortableKeyboardCoordinates, 
  useSortable, 
  rectSortingStrategy 
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart as RechartsPie, Pie, Cell, Area, AreaChart, Legend 
} from 'recharts'

// --- TIPOS ---
interface User {
  id: string
  email: string
  name: string
  role: string
  avatar: string
  color: string
  phone: string
  photo?: string
  department?: string
  startDate?: string
  isAdmin?: boolean
}

interface Client {
  id: string
  empresa: string
  rut: string
  contacto: string
  email: string
  telefono: string
  direccion: string
  ciudad: string
  status: 'activo' | 'inactivo' | 'prospecto'
  cotizaciones: number
  totalVentas: number
  ultimaActividad: string
}

interface Supplier {
  id: string
  empresa: string
  rut: string
  contacto: string
  email: string
  telefono: string
  categoria: string
  productos: string[]
  calificacion: number
  status: 'activo' | 'inactivo'
}

interface Product {
  productCode: string
  title: string
  price: number
  img: string
  category: string
  stock: number
}

interface QuoteItem {
  id: number
  productCode: string
  desc: string
  qty: number
  price: number
  img: string
}

interface Quote {
  id: string
  numero: string
  cliente: Client
  items: QuoteItem[]
  subtotal: number
  iva: number
  total: number
  status: 'borrador' | 'enviada' | 'aprobada' | 'rechazada' | 'vencida'
  fechaCreacion: string
  fechaVencimiento: string
  vendedor: User
  condiciones: {
    validez: string
    pago: string
    entrega: string
  }
}

interface EmailMessage {
  id: string
  from: string
  to: string
  subject: string
  body: string
  date: string
  read: boolean
  starred: boolean
  folder: 'inbox' | 'sent' | 'drafts' | 'trash'
  attachments?: string[]
}

interface Notification {
  id: string
  type: 'pending' | 'comms' | 'finance' | 'alerts' | 'admin'
  title: string
  message: string
  date: string
  read: boolean
  icon: React.ElementType
  color: string
}

interface DashboardWidget {
  id: string
  title: string
  type: 'kpi' | 'chart' | 'list' | 'status'
  size: 'small' | 'medium' | 'large'
  visible: boolean
  adminOnly?: boolean
}

interface ThemeSettings {
  mode: 'light' | 'dark' | 'system'
  primaryColor: string
  density: 'compact' | 'normal' | 'comfortable'
  sidebarCollapsed: boolean
}

interface MediaAsset {
  id: string
  name: string
  type: 'logo' | 'product' | 'banner'
  url: string
  uploadDate: string
  size: string
}

interface DocumentTemplate {
  id: string
  name: string
  type: 'invoice' | 'letter' | 'quote' | 'email'
  lastModified: string
  status: 'active' | 'draft'
}

// --- USUARIOS REALES ---
const USERS: User[] = [
  { id: '1', email: 'eugenio@dfscorporativos.cl', name: 'Eugenio Miranda Calvo', role: 'Gerente General', avatar: 'EM', color: 'bg-blue-600', phone: '+569 9887 4637', department: 'Dirección', startDate: '2015-03-15' },
  { id: '2', email: 'lidia@dfscorporativos.cl', name: 'Lidia Ortubia', role: 'Gerente Comercial', avatar: 'LO', color: 'bg-emerald-600', phone: '+569 6872 4737', department: 'Comercial', startDate: '2018-06-01' },
  { id: '3', email: 'esteban@mad.ceo', name: 'Esteban Miranda', role: 'Soporte MAD.ceo', avatar: 'ES', color: 'bg-slate-900', phone: '+569 1234 5678', department: 'IT', startDate: '2020-01-10', isAdmin: true },
  { id: '4', email: 'damian@mad.ceo', name: 'Damián Miranda', role: 'CEO MAD.ceo', avatar: 'DM', color: 'bg-violet-600', phone: '+569 8765 4321', department: 'IT', startDate: '2019-05-20', isAdmin: true },
]

// --- MÓDULOS DISPONIBLES ---
const ALL_MODULES = [
  { id: 'dashboard', title: 'Dashboard', icon: LayoutDashboard, allowedRoles: ['GERENTE_GENERAL', 'GERENTE_COMERCIAL', 'SOPORTE_DEV', 'MAD_ADMIN'] },
  { id: 'cotizador', title: 'Cotizador', icon: Calculator, allowedRoles: ['GERENTE_GENERAL', 'GERENTE_COMERCIAL', 'SOPORTE_DEV', 'MAD_ADMIN'] },
  { id: 'propuestas', title: 'Propuestas', icon: FileText, allowedRoles: ['GERENTE_GENERAL', 'GERENTE_COMERCIAL', 'SOPORTE_DEV', 'MAD_ADMIN'] },
  { id: 'mailing', title: 'Mailing', icon: Mail, allowedRoles: ['GERENTE_GENERAL', 'GERENTE_COMERCIAL', 'SOPORTE_DEV', 'MAD_ADMIN'] },
  { id: 'clientes', title: 'Clientes', icon: Users, allowedRoles: ['GERENTE_GENERAL', 'GERENTE_COMERCIAL', 'SOPORTE_DEV', 'MAD_ADMIN'] },
  { id: 'proveedores', title: 'Proveedores', icon: Truck, allowedRoles: ['GERENTE_GENERAL', 'SOPORTE_DEV', 'MAD_ADMIN'] },
  { id: 'productos', title: 'Productos', icon: Package, allowedRoles: ['GERENTE_GENERAL', 'GERENTE_COMERCIAL', 'SOPORTE_DEV', 'MAD_ADMIN'] },
  { id: 'configuracion', title: 'Configuración', icon: Settings2, allowedRoles: ['GERENTE_GENERAL', 'SOPORTE_DEV', 'MAD_ADMIN'] },
]

// --- MÓDULOS DE MANTENIMIENTO (Solo Admin) ---
const MAINTAINER_MODULES = [
  { id: 'users-manager', title: 'Gestión Usuarios', icon: UserCog, allowedRoles: ['MAD_ADMIN'] },
  { id: 'theme-settings', title: 'Tema & Apariencia', icon: Palette, allowedRoles: ['MAD_ADMIN'] },
  { id: 'media-manager', title: 'Gestor de Medios', icon: ImageIcon, allowedRoles: ['MAD_ADMIN'] },
  { id: 'json-manager', title: 'JSON Productos', icon: FileJson, allowedRoles: ['MAD_ADMIN'] },
  { id: 'uf-templates', title: 'UF & Plantillas', icon: FileCode, allowedRoles: ['MAD_ADMIN'] },
]

// --- DATOS SIMULADOS ---
const INITIAL_CLIENTS: Client[] = [
  { id: '1', empresa: 'Falabella Retail', rut: '96.532.330-9', contacto: 'María González', email: 'mgonzalez@falabella.cl', telefono: '+562 2380 5000', direccion: 'Av. Kennedy 9001', ciudad: 'Santiago', status: 'activo', cotizaciones: 12, totalVentas: 45000000, ultimaActividad: '2024-01-15' },
  { id: '2', empresa: 'Cencosud S.A.', rut: '93.834.000-5', contacto: 'Carlos Pérez', email: 'cperez@cencosud.cl', telefono: '+562 2959 0000', direccion: 'Av. Kennedy 9001', ciudad: 'Santiago', status: 'activo', cotizaciones: 8, totalVentas: 32000000, ultimaActividad: '2024-01-12' },
  { id: '3', empresa: 'BCI Seguros', rut: '96.579.280-0', contacto: 'Andrea Silva', email: 'asilva@bci.cl', telefono: '+562 2692 8000', direccion: 'El Golf 125', ciudad: 'Santiago', status: 'prospecto', cotizaciones: 2, totalVentas: 0, ultimaActividad: '2024-01-10' },
  { id: '4', empresa: 'Entel PCS', rut: '92.580.000-7', contacto: 'Roberto Muñoz', email: 'rmunoz@entel.cl', telefono: '+562 2360 0000', direccion: 'Av. Costanera Sur 2760', ciudad: 'Santiago', status: 'activo', cotizaciones: 15, totalVentas: 67000000, ultimaActividad: '2024-01-14' },
  { id: '5', empresa: 'Copec S.A.', rut: '99.520.000-7', contacto: 'Patricia Rojas', email: 'projas@copec.cl', telefono: '+562 2461 7000', direccion: 'Agustinas 1382', ciudad: 'Santiago', status: 'inactivo', cotizaciones: 3, totalVentas: 8500000, ultimaActividad: '2023-11-20' },
]

const INITIAL_SUPPLIERS: Supplier[] = [
  { id: '1', empresa: 'PromoImport Chile', rut: '76.123.456-7', contacto: 'Juan Martínez', email: 'ventas@promoimport.cl', telefono: '+562 2345 6789', categoria: 'Merchandising', productos: ['Lentes', 'Gorros', 'Mochilas'], calificacion: 4.5, status: 'activo' },
  { id: '2', empresa: 'CDO Promocionales', rut: '76.234.567-8', contacto: 'Ana López', email: 'contacto@cdopromocionales.com', telefono: '+562 3456 7890', categoria: 'Textiles', productos: ['Poleras', 'Chalecos', 'Gorros'], calificacion: 4.8, status: 'activo' },
  { id: '3', empresa: 'Regalos Corporativos SpA', rut: '77.345.678-9', contacto: 'Pedro Soto', email: 'pedidos@regaloscorp.cl', telefono: '+562 4567 8901', categoria: 'Tecnología', productos: ['Pendrives', 'Parlantes', 'Cargadores'], calificacion: 4.2, status: 'activo' },
  { id: '4', empresa: 'ImportGifts Ltda', rut: '78.456.789-0', contacto: 'Carolina Vega', email: 'cvega@importgifts.cl', telefono: '+562 5678 9012', categoria: 'Accesorios', productos: ['Relojes', 'Llaveros', 'Billeteras'], calificacion: 3.9, status: 'inactivo' },
]

const PRODUCTS_DB: Product[] = [
  { productCode: "B189", title: "Anteojos Lentes de sol «SUNNY» UV400", price: 2500, img: "https://promoimport.cl/wp-content/uploads/2021/04/W7.jpg", category: "Accesorios", stock: 500 },
  { productCode: "T789", title: "Cooler \"COSTERA MINI\"", price: 8500, img: "https://d2jygl58194cng.cloudfront.net/product_images/pictures/000/159/852/original/alt_promocional_publicitario-Cinta-Metrica-T753_contexto-1.jpg", category: "Outdoor", stock: 200 },
  { productCode: "W8", title: "Descorchador Profesional Sommelier", price: 4800, img: "https://promoimport.cl/wp-content/uploads/2021/04/W7-B.jpg", category: "Bar", stock: 150 },
  { productCode: "M456", title: "Mochila Urbana Porta Laptop", price: 12500, img: "https://chile.cdopromocionales.com/product_variants/42488.jpg", category: "Bolsos", stock: 100 },
  { productCode: "P001", title: "Polera Piqué Algodón Premium", price: 8900, img: "https://promoimport.cl/wp-content/uploads/2021/04/W7.jpg", category: "Textil", stock: 300 },
  { productCode: "USB32", title: "Pendrive USB 32GB Metal", price: 5500, img: "https://promoimport.cl/wp-content/uploads/2021/04/W7-B.jpg", category: "Tecnología", stock: 400 },
  { productCode: "TM01", title: "Taza Mágica Térmica", price: 3200, img: "https://chile.cdopromocionales.com/product_variants/42488.jpg", category: "Escritorio", stock: 250 },
  { productCode: "BOT500", title: "Botella Térmica Acero 500ml", price: 7800, img: "https://promoimport.cl/wp-content/uploads/2021/04/W7.jpg", category: "Outdoor", stock: 180 },
]

const INITIAL_EMAILS: EmailMessage[] = [
  { id: '1', from: 'mgonzalez@falabella.cl', to: 'eugenio@dfscorporativos.cl', subject: 'Cotización productos navidad 2024', body: 'Estimado Eugenio,\n\nEsperamos que se encuentre bien. Nos gustaría solicitar una cotización para productos promocionales para nuestra campaña de navidad.\n\nRequerimos:\n- 500 unidades de lentes de sol\n- 300 coolers\n- 200 mochilas\n\nQuedamos atentos a su respuesta.\n\nSaludos cordiales,\nMaría González\nFalabella Retail', date: '2024-01-15T10:30:00', read: false, starred: true, folder: 'inbox' },
  { id: '2', from: 'cperez@cencosud.cl', to: 'eugenio@dfscorporativos.cl', subject: 'Re: Propuesta corporativa Q1', body: 'Hola Eugenio,\n\nRecibimos su propuesta y la estamos evaluando internamente. Les confirmaremos nuestra decisión la próxima semana.\n\nGracias,\nCarlos', date: '2024-01-14T15:45:00', read: true, starred: false, folder: 'inbox' },
  { id: '3', from: 'eugenio@dfscorporativos.cl', to: 'asilva@bci.cl', subject: 'Propuesta merchandising BCI', body: 'Estimada Andrea,\n\nAdjunto encontrará nuestra propuesta detallada para el programa de merchandising corporativo de BCI.\n\nQuedamos a su disposición para cualquier consulta.\n\nSaludos,\nEugenio Miranda', date: '2024-01-13T09:00:00', read: true, starred: false, folder: 'sent' },
  { id: '4', from: 'ventas@promoimport.cl', to: 'eugenio@dfscorporativos.cl', subject: 'Actualización stock y precios Enero', body: 'Estimado cliente,\n\nLe informamos que hemos actualizado nuestro catálogo con nuevos productos y precios especiales para este mes.\n\nVisite nuestra web para más información.\n\nSaludos,\nEquipo PromoImport', date: '2024-01-12T11:20:00', read: true, starred: false, folder: 'inbox' },
  { id: '5', from: 'rrhh@dfscorporativos.cl', to: 'eugenio@dfscorporativos.cl', subject: 'Recordatorio: Evaluaciones de desempeño', body: 'Estimado equipo,\n\nLes recordamos que las evaluaciones de desempeño del Q4 deben completarse antes del 20 de enero.\n\nSaludos,\nRRHH', date: '2024-01-11T08:00:00', read: false, starred: false, folder: 'inbox' },
]

const INITIAL_QUOTES: Quote[] = [
  {
    id: '1',
    numero: 'COT-2024-001',
    cliente: INITIAL_CLIENTS[0],
    items: [
      { id: 1, productCode: 'B189', desc: 'Anteojos Lentes de sol «SUNNY» UV400', qty: 500, price: 2500, img: 'https://promoimport.cl/wp-content/uploads/2021/04/W7.jpg' },
      { id: 2, productCode: 'T789', desc: 'Cooler "COSTERA MINI"', qty: 300, price: 8500, img: 'https://d2jygl58194cng.cloudfront.net/product_images/pictures/000/159/852/original/alt_promocional_publicitario-Cinta-Metrica-T753_contexto-1.jpg' },
    ],
    subtotal: 3800000,
    iva: 722000,
    total: 4522000,
    status: 'enviada',
    fechaCreacion: '2024-01-10',
    fechaVencimiento: '2024-01-25',
    vendedor: USERS[0],
    condiciones: { validez: '15 Días', pago: '50% Adelanto / 50% Contra Entrega', entrega: '10 a 15 días hábiles' }
  },
  {
    id: '2',
    numero: 'COT-2024-002',
    cliente: INITIAL_CLIENTS[1],
    items: [
      { id: 1, productCode: 'M456', desc: 'Mochila Urbana Porta Laptop', qty: 200, price: 12500, img: 'https://chile.cdopromocionales.com/product_variants/42488.jpg' },
    ],
    subtotal: 2500000,
    iva: 475000,
    total: 2975000,
    status: 'aprobada',
    fechaCreacion: '2024-01-08',
    fechaVencimiento: '2024-01-23',
    vendedor: USERS[0],
    condiciones: { validez: '15 Días', pago: '50% Adelanto / 50% Contra Entrega', entrega: '10 a 15 días hábiles' }
  },
  {
    id: '3',
    numero: 'COT-2024-003',
    cliente: INITIAL_CLIENTS[3],
    items: [
      { id: 1, productCode: 'P001', desc: 'Polera Piqué Algodón Premium', qty: 1000, price: 8900, img: 'https://promoimport.cl/wp-content/uploads/2021/04/W7.jpg' },
      { id: 2, productCode: 'USB32', desc: 'Pendrive USB 32GB Metal', qty: 500, price: 5500, img: 'https://promoimport.cl/wp-content/uploads/2021/04/W7-B.jpg' },
    ],
    subtotal: 11650000,
    iva: 2213500,
    total: 13863500,
    status: 'borrador',
    fechaCreacion: '2024-01-14',
    fechaVencimiento: '2024-01-29',
    vendedor: USERS[0],
    condiciones: { validez: '15 Días', pago: '30% Adelanto / 70% Contra Entrega', entrega: '15 a 20 días hábiles' }
  },
]

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: '1', type: 'pending', title: 'Cotizaciones pendientes', message: '3 propuestas enviadas hace más de 3 días sin respuesta', date: '2024-01-15T10:00:00', read: false, icon: Clock, color: 'text-amber-500' },
  { id: '2', type: 'comms', title: 'Correos sin leer', message: '5 correos nuevos en tu bandeja de entrada', date: '2024-01-15T09:30:00', read: false, icon: Mail, color: 'text-blue-500' },
  { id: '3', type: 'finance', title: 'Factura #1024 pagada', message: 'Falabella Retail ha pagado la factura #1024', date: '2024-01-14T16:00:00', read: false, icon: CheckCircle2, color: 'text-emerald-500' },
  { id: '4', type: 'finance', title: 'Factura #1025 vencida', message: 'La factura #1025 de Cencosud tiene 5 días de mora', date: '2024-01-14T10:00:00', read: false, icon: AlertTriangle, color: 'text-red-500' },
  { id: '5', type: 'alerts', title: 'Cumpleaños: Cliente Juan', message: 'Hoy cumple años Juan Martínez de PromoImport', date: '2024-01-15T00:00:00', read: false, icon: Cake, color: 'text-pink-500' },
  { id: '6', type: 'admin', title: 'Ticket de soporte #99', message: 'Nuevo ticket de soporte activo requiere atención', date: '2024-01-15T08:00:00', read: false, icon: Ticket, color: 'text-violet-500' },
  { id: '7', type: 'admin', title: 'Mantenimiento programado', message: 'Mantenimiento preventivo del servidor programado para mañana 3:00 AM', date: '2024-01-14T18:00:00', read: false, icon: Wrench, color: 'text-slate-500' },
]

const INITIAL_WIDGETS: DashboardWidget[] = [
  { id: 'total-clients', title: 'Total Clientes', type: 'kpi', size: 'small', visible: true },
  { id: 'total-products', title: 'Total Productos', type: 'kpi', size: 'small', visible: true },
  { id: 'total-templates', title: 'Total Plantillas', type: 'kpi', size: 'small', visible: true, adminOnly: true },
  { id: 'email-status', title: 'Estado Email', type: 'status', size: 'small', visible: true, adminOnly: true },
  { id: 'active-maintainers', title: 'Mantenedores Activos', type: 'kpi', size: 'small', visible: true, adminOnly: true },
  { id: 'json-sync', title: 'Sync JSON', type: 'status', size: 'small', visible: true, adminOnly: true },
  { id: 'suppliers-count', title: 'Proveedores', type: 'kpi', size: 'small', visible: true },
  { id: 'sales-chart', title: 'Ventas Mensuales', type: 'chart', size: 'large', visible: true },
  { id: 'quotes-status', title: 'Estado Cotizaciones', type: 'chart', size: 'medium', visible: true },
  { id: 'recent-activity', title: 'Actividad Reciente', type: 'list', size: 'medium', visible: true },
]

const INITIAL_MEDIA: MediaAsset[] = [
  { id: '1', name: 'Logo DFS Principal', type: 'logo', url: '/logo-dfs.png', uploadDate: '2024-01-01', size: '45 KB' },
  { id: '2', name: 'Logo DFS Blanco', type: 'logo', url: '/logo-dfs-white.png', uploadDate: '2024-01-01', size: '32 KB' },
  { id: '3', name: 'Banner Navidad 2024', type: 'banner', url: '/banner-navidad.jpg', uploadDate: '2024-01-10', size: '1.2 MB' },
  { id: '4', name: 'Cooler Producto', type: 'product', url: '/cooler.jpg', uploadDate: '2024-01-05', size: '850 KB' },
]

const INITIAL_TEMPLATES: DocumentTemplate[] = [
  { id: '1', name: 'Cotización Estándar', type: 'quote', lastModified: '2024-01-10', status: 'active' },
  { id: '2', name: 'Factura Electrónica', type: 'invoice', lastModified: '2024-01-08', status: 'active' },
  { id: '3', name: 'Carta de Presentación', type: 'letter', lastModified: '2024-01-05', status: 'active' },
  { id: '4', name: 'Email Seguimiento', type: 'email', lastModified: '2024-01-12', status: 'active' },
  { id: '5', name: 'Cotización Premium', type: 'quote', lastModified: '2024-01-03', status: 'draft' },
]

// --- CHART DATA ---
const SALES_DATA = [
  { month: 'Ago', ventas: 12500000, cotizaciones: 15 },
  { month: 'Sep', ventas: 18200000, cotizaciones: 22 },
  { month: 'Oct', ventas: 15800000, cotizaciones: 18 },
  { month: 'Nov', ventas: 22100000, cotizaciones: 28 },
  { month: 'Dic', ventas: 31500000, cotizaciones: 35 },
  { month: 'Ene', ventas: 21360500, cotizaciones: 24 },
]

const QUOTES_STATUS_DATA = [
  { name: 'Aprobadas', value: 45, color: '#10b981' },
  { name: 'Pendientes', value: 25, color: '#f59e0b' },
  { name: 'Rechazadas', value: 15, color: '#ef4444' },
  { name: 'Borradores', value: 15, color: '#94a3b8' },
]

const CATEGORY_DATA = [
  { category: 'Textil', total: 8500000 },
  { category: 'Tecnología', total: 6200000 },
  { category: 'Outdoor', total: 4800000 },
  { category: 'Accesorios', total: 3200000 },
  { category: 'Escritorio', total: 2100000 },
]

// --- LOGO DFS ---
const LogoDFS = ({ className = "h-10", textColor = "text-white" }: { className?: string, textColor?: string }) => (
  <div className={`flex items-center gap-2 ${className} ${textColor}`}>
    <div className="bg-current p-1.5 rounded-lg">
      <span className={`${textColor === 'text-white' ? 'text-black' : 'text-white'} font-black text-xl tracking-tighter`}>DFS</span>
    </div>
    <div className="flex flex-col leading-none pt-0.5">
      <span className="font-bold text-sm tracking-widest">CORPORATIVOS</span>
      <span className="text-[8px] opacity-70 uppercase tracking-[0.2em]">Soluciones Integrales</span>
    </div>
  </div>
)

// --- UTILS ---
const fmt = (v: number) => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', minimumFractionDigits: 0 }).format(v)
const fmtDate = (d: string) => new Date(d).toLocaleDateString('es-CL', { day: '2-digit', month: 'short', year: 'numeric' })

// --- DYNAMIC CLOCK COMPONENT ---
const DynamicClock = () => {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex items-center gap-2 text-sm text-slate-600">
      <Clock size={14} />
      <span className="font-mono">
        {time.toLocaleDateString('es-CL', { weekday: 'short', day: '2-digit', month: 'short' })} 
        {' '}
        <span className="font-bold">{time.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
      </span>
    </div>
  )
}

// --- SORTABLE WIDGET COMPONENT ---
const SortableWidget = ({ widget, children }: { widget: DashboardWidget, children: React.ReactNode }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: widget.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const sizeClasses = {
    small: 'col-span-1',
    medium: 'col-span-1 md:col-span-2',
    large: 'col-span-1 md:col-span-2 lg:col-span-3',
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${sizeClasses[widget.size]} ${isDragging ? 'z-50' : ''}`}
    >
      <Card className="h-full relative group">
        <div
          {...attributes}
          {...listeners}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing p-1 rounded hover:bg-slate-100"
        >
          <GripVertical size={14} className="text-slate-400" />
        </div>
        {children}
      </Card>
    </div>
  )
}

// --- NOTIFICATION BELL COMPONENT ---
const NotificationBell = ({ notifications, isAdmin, onMarkRead }: { notifications: Notification[], isAdmin: boolean, onMarkRead: (id: string) => void }) => {
  const [open, setOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('all')

  const filteredNotifications = useMemo(() => {
    let filtered = notifications
    if (!isAdmin) {
      filtered = filtered.filter(n => n.type !== 'admin')
    }
    if (activeTab !== 'all') {
      filtered = filtered.filter(n => n.type === activeTab)
    }
    return filtered
  }, [notifications, isAdmin, activeTab])

  const unreadCount = notifications.filter(n => !n.read && (isAdmin || n.type !== 'admin')).length

  const tabs = [
    { id: 'all', label: 'Todas' },
    { id: 'pending', label: 'Pendientes' },
    { id: 'comms', label: 'Comunicaciones' },
    { id: 'finance', label: 'Finanzas' },
    { id: 'alerts', label: 'Alertas' },
    ...(isAdmin ? [{ id: 'admin', label: 'Admin' }] : []),
  ]

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="relative">
          <Bell size={18} />
          {unreadCount > 0 && (
            <motion.span 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold"
            >
              {unreadCount}
            </motion.span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96 p-0" align="end">
        <div className="p-4 border-b border-slate-100">
          <h3 className="font-bold text-lg">Notificaciones</h3>
          <p className="text-sm text-slate-500">{unreadCount} sin leer</p>
        </div>
        
        <div className="flex gap-1 p-2 border-b border-slate-100 overflow-x-auto">
          {tabs.map(tab => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab(tab.id)}
              className="text-xs whitespace-nowrap"
            >
              {tab.label}
            </Button>
          ))}
        </div>

        <ScrollArea className="h-80">
          <AnimatePresence>
            {filteredNotifications.length === 0 ? (
              <div className="p-8 text-center text-slate-500">
                <Bell size={32} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">No hay notificaciones</p>
              </div>
            ) : (
              filteredNotifications.map((notification, idx) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => onMarkRead(notification.id)}
                  className={`p-4 border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors ${!notification.read ? 'bg-blue-50/50' : ''}`}
                >
                  <div className="flex gap-3">
                    <div className={`p-2 rounded-full bg-slate-100 ${notification.color}`}>
                      <notification.icon size={16} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${!notification.read ? 'font-semibold' : ''}`}>{notification.title}</p>
                      <p className="text-xs text-slate-500 truncate">{notification.message}</p>
                      <p className="text-[10px] text-slate-400 mt-1">
                        {new Date(notification.date).toLocaleString('es-CL')}
                      </p>
                    </div>
                    {!notification.read && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-2" />
                    )}
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </ScrollArea>

        <div className="p-2 border-t border-slate-100">
          <Button variant="ghost" size="sm" className="w-full text-sm">
            Ver todas las notificaciones
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

// === DASHBOARD VIEW ===
const DashboardView = ({ 
  user, 
  quotes, 
  clients, 
  suppliers, 
  products, 
  isAdminView,
  widgets,
  setWidgets 
}: { 
  user: User, 
  quotes: Quote[], 
  clients: Client[], 
  suppliers: Supplier[],
  products: Product[],
  isAdminView: boolean,
  widgets: DashboardWidget[],
  setWidgets: React.Dispatch<React.SetStateAction<DashboardWidget[]>>
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const stats = useMemo(() => {
    const totalVentas = quotes.filter(q => q.status === 'aprobada').reduce((acc, q) => acc + q.total, 0)
    const cotizacionesPendientes = quotes.filter(q => q.status === 'enviada').length
    const clientesActivos = clients.filter(c => c.status === 'activo').length
    const tasaConversion = quotes.length > 0 ? (quotes.filter(q => q.status === 'aprobada').length / quotes.length * 100).toFixed(1) : '0'
    
    return { totalVentas, cotizacionesPendientes, clientesActivos, tasaConversion }
  }, [quotes, clients])

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      setWidgets((items) => {
        const oldIndex = items.findIndex(i => i.id === active.id)
        const newIndex = items.findIndex(i => i.id === over.id)
        return arrayMove(items, oldIndex, newIndex)
      })
    }
  }

  const visibleWidgets = widgets.filter(w => w.visible && (!w.adminOnly || isAdminView))

  const renderWidgetContent = (widget: DashboardWidget) => {
    switch (widget.id) {
      case 'total-clients':
        return (
          <>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-500">Total Clientes</CardTitle>
                <Users className="h-4 w-4 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{clients.length}</div>
              <div className="flex items-center text-xs text-emerald-600 mt-1">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +{clients.filter(c => c.status === 'activo').length} activos
              </div>
            </CardContent>
          </>
        )
      case 'total-products':
        return (
          <>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-500">Total Productos</CardTitle>
                <Package className="h-4 w-4 text-emerald-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{products.length}</div>
              <div className="text-xs text-slate-500 mt-1">
                Stock total: {products.reduce((acc, p) => acc + p.stock, 0).toLocaleString('es-CL')}
              </div>
            </CardContent>
          </>
        )
      case 'total-templates':
        return (
          <>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-500">Plantillas</CardTitle>
                <FileText className="h-4 w-4 text-violet-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">5</div>
              <div className="text-xs text-slate-500 mt-1">4 activas, 1 borrador</div>
            </CardContent>
          </>
        )
      case 'email-status':
        return (
          <>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-500">Estado Email</CardTitle>
                <Mail className="h-4 w-4 text-emerald-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-bold text-emerald-600">Conectado</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">SMTP: mail.dfscorporativos.cl</div>
            </CardContent>
          </>
        )
      case 'active-maintainers':
        return (
          <>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-500">Mantenedores</CardTitle>
                <UserCog className="h-4 w-4 text-amber-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">2</div>
              <div className="text-xs text-slate-500 mt-1">Esteban, Damián</div>
            </CardContent>
          </>
        )
      case 'json-sync':
        return (
          <>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-500">Sync JSON</CardTitle>
                <Database className="h-4 w-4 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="font-bold text-emerald-600">Sincronizado</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">Última: hace 5 min</div>
            </CardContent>
          </>
        )
      case 'suppliers-count':
        return (
          <>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-slate-500">Proveedores</CardTitle>
                <Truck className="h-4 w-4 text-slate-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{suppliers.length}</div>
              <div className="flex items-center text-xs text-emerald-600 mt-1">
                {suppliers.filter(s => s.status === 'activo').length} activos
              </div>
            </CardContent>
          </>
        )
      case 'sales-chart':
        return (
          <>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Ventas Mensuales</CardTitle>
                <Select defaultValue="6m">
                  <SelectTrigger className="w-24 h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3m">3 meses</SelectItem>
                    <SelectItem value="6m">6 meses</SelectItem>
                    <SelectItem value="1y">1 año</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SALES_DATA}>
                    <defs>
                      <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" tickFormatter={(v) => `$${(v/1000000).toFixed(0)}M`} />
                    <Tooltip 
                      formatter={(value: number) => [fmt(value), 'Ventas']}
                      contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                    />
                    <Area type="monotone" dataKey="ventas" stroke="#3b82f6" strokeWidth={2} fill="url(#colorVentas)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </>
        )
      case 'quotes-status':
        return (
          <>
            <CardHeader>
              <CardTitle className="text-base">Estado Cotizaciones</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPie>
                    <Pie
                      data={QUOTES_STATUS_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {QUOTES_STATUS_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend 
                      verticalAlign="bottom" 
                      height={36}
                      formatter={(value) => <span className="text-xs">{value}</span>}
                    />
                  </RechartsPie>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </>
        )
      case 'recent-activity':
        return (
          <>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Actividad Reciente</CardTitle>
                <Button variant="ghost" size="sm">Ver todo</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {quotes.slice(0, 4).map((quote) => (
                  <div key={quote.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        quote.status === 'aprobada' ? 'bg-emerald-500' :
                        quote.status === 'enviada' ? 'bg-amber-500' :
                        quote.status === 'rechazada' ? 'bg-red-500' :
                        'bg-slate-400'
                      }`} />
                      <div>
                        <p className="font-medium text-sm">{quote.numero}</p>
                        <p className="text-xs text-slate-500">{quote.cliente.empresa}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">{fmt(quote.total)}</p>
                      <p className="text-xs text-slate-500">{fmtDate(quote.fechaCreacion)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </>
        )
      default:
        return null
    }
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {isAdminView ? 'Dashboard MAD.ceo Admin' : `Bienvenido, ${user.name.split(' ')[0]}`}
          </h1>
          <p className="text-slate-500">
            {isAdminView ? 'Vista administrativa con métricas del sistema' : 'Aquí tienes un resumen de tu actividad'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="mr-2 h-4 w-4" />
            Enero 2024
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Ventas Aprobadas</CardTitle>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{fmt(stats.totalVentas)}</div>
            <div className="flex items-center text-xs text-emerald-600 mt-1">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +12.5% vs mes anterior
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Cotizaciones Pendientes</CardTitle>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.cotizacionesPendientes}</div>
            <div className="flex items-center text-xs text-slate-500 mt-1">
              Por aprobar
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Clientes Activos</CardTitle>
            <Users className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.clientesActivos}</div>
            <div className="flex items-center text-xs text-blue-600 mt-1">
              <ArrowUpRight className="h-3 w-3 mr-1" />
              +2 este mes
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Tasa de Conversión</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.tasaConversion}%</div>
            <Progress value={parseFloat(stats.tasaConversion)} className="mt-2 h-1.5" />
          </CardContent>
        </Card>
      </div>

      {/* Drag and Drop Widgets */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={visibleWidgets.map(w => w.id)} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleWidgets.map((widget) => (
              <SortableWidget key={widget.id} widget={widget}>
                {renderWidgetContent(widget)}
              </SortableWidget>
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Category Sales Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Ventas por Categoría</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CATEGORY_DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 12 }} stroke="#94a3b8" tickFormatter={(v) => `$${(v/1000000).toFixed(1)}M`} />
                <YAxis type="category" dataKey="category" tick={{ fontSize: 12 }} stroke="#94a3b8" width={80} />
                <Tooltip formatter={(value: number) => [fmt(value), 'Total']} />
                <Bar dataKey="total" fill="#3b82f6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// === COTIZADOR VIEW ===
const CotizadorView = ({ user, onSaveQuote }: { user: User, onSaveQuote: (quote: Quote) => void }) => {
  const [items, setItems] = useState<QuoteItem[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [productSearchTerm, setProductSearchTerm] = useState("")
  const [showProductDropdown, setShowProductDropdown] = useState(false)
  const [applyIva, setApplyIva] = useState(true)
  const [client, setClient] = useState({ empresa: "", rut: "", contacto: "", email: "" })
  const [conditions, setConditions] = useState({
    validez: "15 Días",
    pago: "50% Adelanto / 50% Contra Entrega",
    entrega: "10 a 15 días hábiles"
  })

  const filteredProducts = PRODUCTS_DB.filter(p => 
    p.title.toLowerCase().includes(productSearchTerm.toLowerCase()) || 
    p.productCode.toLowerCase().includes(productSearchTerm.toLowerCase())
  )

  const subtotal = items.reduce((acc, item) => acc + (item.qty * item.price), 0)
  const ivaValue = applyIva ? subtotal * 0.19 : 0
  const total = subtotal + ivaValue

  const addItem = (p: Product) => {
    setItems([...items, { id: Date.now(), productCode: p.productCode, desc: p.title, qty: 50, price: p.price, img: p.img }])
    setProductSearchTerm("")
    setShowProductDropdown(false)
  }

  const handlePDF = async () => {
    if (items.length === 0) {
      toast.error("Agrega productos antes de generar la cotización")
      return
    }
    if (!client.empresa) {
      toast.error("Ingresa el nombre de la empresa")
      return
    }

    setIsGenerating(true)
    
    const html2pdf = (await import('html2pdf.js')).default
    
    const element = document.getElementById('pdf-template')
    if (element) {
      element.style.display = 'block'

      const opt = {
        margin: 0,
        filename: `Cotizacion_DFS_${client.empresa || 'Cliente'}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' as const }
      }

      await html2pdf().from(element).set(opt).save()
      element.style.display = 'none'
      toast.success("Cotización generada exitosamente")
    }
    
    setIsGenerating(false)
  }

  const handleSaveQuote = () => {
    if (items.length === 0) {
      toast.error("Agrega productos antes de guardar")
      return
    }
    
    const newQuote: Quote = {
      id: Date.now().toString(),
      numero: `COT-2024-${String(Date.now()).slice(-3)}`,
      cliente: {
        id: Date.now().toString(),
        empresa: client.empresa,
        rut: client.rut,
        contacto: client.contacto,
        email: client.email,
        telefono: '',
        direccion: '',
        ciudad: '',
        status: 'prospecto',
        cotizaciones: 1,
        totalVentas: 0,
        ultimaActividad: new Date().toISOString().split('T')[0]
      },
      items,
      subtotal,
      iva: ivaValue,
      total,
      status: 'borrador',
      fechaCreacion: new Date().toISOString().split('T')[0],
      fechaVencimiento: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      vendedor: user,
      condiciones: conditions
    }
    
    onSaveQuote(newQuote)
    toast.success("Cotización guardada como borrador")
  }

  return (
    <div className="p-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
      {/* PANEL IZQUIERDO */}
      <div className="lg:col-span-4 space-y-6 overflow-y-auto pr-2 pb-10">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Users size={18} className="text-blue-600"/> Datos del Cliente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Empresa" value={client.empresa} onChange={e => setClient({...client, empresa: e.target.value})} />
            <Input placeholder="RUT" value={client.rut} onChange={e => setClient({...client, rut: e.target.value})} />
            <Input placeholder="Atención a" value={client.contacto} onChange={e => setClient({...client, contacto: e.target.value})} />
            <Input placeholder="Email" value={client.email} onChange={e => setClient({...client, email: e.target.value})} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <PackageSearch size={18} className="text-blue-600"/> Buscar Productos
            </CardTitle>
          </CardHeader>
          <CardContent className="relative">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-slate-400" size={16} />
              <Input 
                placeholder="Ej: Cooler o B189..." 
                value={productSearchTerm} 
                onChange={e => { setProductSearchTerm(e.target.value); setShowProductDropdown(true); }}
                onFocus={() => setShowProductDropdown(true)}
                className="pl-9"
              />
              
              {showProductDropdown && productSearchTerm && (
                <div className="absolute top-full left-0 right-0 bg-white border border-slate-200 mt-2 rounded-xl shadow-xl z-50 max-h-60 overflow-y-auto">
                  {filteredProducts.map(p => (
                    <button key={p.productCode} onClick={() => addItem(p)} className="w-full flex items-center gap-3 p-3 hover:bg-blue-50 border-b border-slate-100 last:border-0 text-left transition-colors">
                      <img src={p.img} className="w-10 h-10 rounded border object-cover bg-white" alt="" />
                      <div className="flex-1 overflow-hidden">
                        <p className="font-bold text-xs text-slate-800 truncate">{p.title}</p>
                        <p className="text-[10px] text-slate-500 font-mono">{p.productCode} - {fmt(p.price)}</p>
                      </div>
                      <Plus size={16} className="text-blue-500" />
                    </button>
                  ))}
                  {filteredProducts.length === 0 && (
                    <div className="p-4 text-center text-slate-500 text-sm">No se encontraron productos</div>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <FileCheck size={18} className="text-emerald-600"/> Condiciones
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label className="text-xs text-slate-500">Validez</Label>
              <Input value={conditions.validez} onChange={e => setConditions({...conditions, validez: e.target.value})} />
            </div>
            <div>
              <Label className="text-xs text-slate-500">Forma de Pago</Label>
              <Input value={conditions.pago} onChange={e => setConditions({...conditions, pago: e.target.value})} />
            </div>
            <div>
              <Label className="text-xs text-slate-500">Tiempo de Entrega</Label>
              <Input value={conditions.entrega} onChange={e => setConditions({...conditions, entrega: e.target.value})} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* PANEL DERECHO */}
      <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden h-full">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <span className="font-bold text-slate-700">Detalle de la Propuesta</span>
          <div className="flex items-center gap-3">
            <Button 
              variant={applyIva ? "default" : "outline"} 
              size="sm" 
              onClick={() => setApplyIva(!applyIva)}
              className="gap-2"
            >
              IVA 19% {applyIva ? <CheckCircle2 size={14}/> : <X size={14}/>}
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1 p-4">
          {items.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-slate-400 space-y-2">
              <Calculator size={48} strokeWidth={1} />
              <p>Busca productos a la izquierda para comenzar</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item, idx) => (
                <motion.div 
                  key={item.id} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/30 group hover:border-blue-200 transition-all"
                >
                  <img src={item.img} className="w-16 h-16 rounded-lg object-cover border bg-white" alt="" />
                  <div className="flex-1 space-y-2 w-full">
                    <Input 
                      value={item.desc} 
                      onChange={e => {
                        const newItems = [...items]
                        newItems[idx].desc = e.target.value
                        setItems(newItems)
                      }} 
                      className="bg-transparent font-bold border-transparent focus:border-blue-300"
                    />
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Cant:</span>
                        <Input 
                          type="number" 
                          value={item.qty} 
                          onChange={e => {
                            const newItems = [...items]
                            newItems[idx].qty = parseInt(e.target.value) || 0
                            setItems(newItems)
                          }} 
                          className="w-20 text-center font-bold text-blue-600"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Unitario:</span>
                        <Input 
                          type="number" 
                          value={item.price} 
                          onChange={e => {
                            const newItems = [...items]
                            newItems[idx].price = parseInt(e.target.value) || 0
                            setItems(newItems)
                          }} 
                          className="w-28 text-right font-bold"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-black text-slate-900">{fmt(item.qty * item.price)}</p>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setItems(items.filter(i => i.id !== item.id))} 
                      className="text-red-400 hover:text-red-600 mt-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={16}/>
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </ScrollArea>

        {/* FOOTER */}
        <div className="bg-slate-950 p-6 text-white shrink-0">
          <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6">
            <div className="space-y-1 w-full md:w-auto">
              <div className="flex justify-between md:gap-10 text-slate-400 text-sm">
                <span>Neto:</span> 
                <span className="font-bold text-slate-200">{fmt(subtotal)}</span>
              </div>
              {applyIva && (
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>IVA (19%):</span> 
                  <span className="font-bold text-slate-200">{fmt(ivaValue)}</span>
                </div>
              )}
              <Separator className="my-2 bg-slate-800" />
              <div className="flex justify-between items-baseline gap-4">
                <span className="text-lg font-bold">TOTAL:</span> 
                <span className="text-3xl font-black text-blue-400 tracking-tighter">{fmt(total)}</span>
              </div>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <Button 
                variant="outline" 
                onClick={handleSaveQuote} 
                disabled={items.length === 0}
                className="flex-1 md:flex-initial bg-slate-800 border-slate-700 hover:bg-slate-700 text-white"
              >
                <Save size={18} className="mr-2" />
                Guardar
              </Button>
              <Button 
                onClick={handlePDF} 
                disabled={isGenerating || items.length === 0}
                className="flex-1 md:flex-initial bg-white hover:bg-slate-100 text-black font-black"
              >
                {isGenerating ? (
                  <><Loader2 className="animate-spin mr-2" size={18}/> Procesando...</>
                ) : (
                  <><FileText size={18} className="mr-2"/> GENERAR PDF</>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* PDF TEMPLATE (HIDDEN) */}
      <div id="pdf-template" style={{ display: 'none', background: 'white', width: '210mm', padding: '15mm', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '3px solid black', paddingBottom: '8mm', marginBottom: '8mm' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: 'black', padding: '10px', borderRadius: '5px' }}>
              <span style={{ color: 'white', fontWeight: '900', fontSize: '24px' }}>DFS</span>
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>DFS CORPORATIVOS</h1>
              <p style={{ margin: 0, fontSize: '10px', color: '#666' }}>Santiago, Chile | www.dfscorporativos.cl</p>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h2 style={{ margin: 0, fontSize: '28px', fontWeight: '900', letterSpacing: '-1px' }}>COTIZACION</h2>
            <p style={{ margin: '2mm 0 0 0', fontSize: '12px', fontWeight: 'bold' }}>Fecha: {new Date().toLocaleDateString('es-CL')}</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5mm', background: '#f8fafc', padding: '5mm', borderRadius: '4px', marginBottom: '10mm', fontSize: '12px', border: '1px solid #e2e8f0' }}>
          <div><strong>Empresa:</strong> {client.empresa || '---'}</div>
          <div><strong>RUT:</strong> {client.rut || '---'}</div>
          <div><strong>Atencion:</strong> {client.contacto || '---'}</div>
          <div><strong>Email:</strong> {client.email || '---'}</div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '10mm' }}>
          <thead>
            <tr style={{ background: 'black', color: 'white', textAlign: 'left', fontSize: '11px' }}>
              <th style={{ padding: '3mm', width: '15mm', textAlign: 'center' }}>CANT</th>
              <th style={{ padding: '3mm' }}>DESCRIPCION / PRODUCTO</th>
              <th style={{ padding: '3mm', textAlign: 'right', width: '25mm' }}>UNITARIO</th>
              <th style={{ padding: '3mm', textAlign: 'right', width: '30mm' }}>SUBTOTAL</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid #edf2f7', fontSize: '11px', background: idx % 2 === 0 ? 'white' : '#fafafa' }}>
                <td style={{ padding: '3mm', textAlign: 'center', fontWeight: 'bold' }}>{item.qty}</td>
                <td style={{ padding: '3mm' }}>
                  <div style={{ fontWeight: 'bold' }}>{item.desc}</div>
                  <div style={{ fontSize: '9px', color: '#888', marginTop: '1mm' }}>SKU: {item.productCode}</div>
                </td>
                <td style={{ padding: '3mm', textAlign: 'right' }}>{fmt(item.price)}</td>
                <td style={{ padding: '3mm', textAlign: 'right', fontWeight: 'bold' }}>{fmt(item.qty * item.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '15mm' }}>
          <div style={{ width: '60mm', border: '1px solid black', padding: '4mm', background: '#f8fafc' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '2mm' }}><span>Neto:</span> <span>{fmt(subtotal)}</span></div>
            {applyIva && <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '2mm' }}><span>IVA (19%):</span> <span>{fmt(ivaValue)}</span></div>}
            <div style={{ borderTop: '1px solid #cbd5e1', paddingTop: '2mm', display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: '900' }}><span>TOTAL:</span> <span>{fmt(total)}</span></div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10mm', fontSize: '10px' }}>
          <div style={{ color: '#666' }}>
            <h4 style={{ color: 'black', marginBottom: '2mm', fontSize: '11px' }}>CONDICIONES COMERCIALES</h4>
            <p style={{ margin: '1mm 0' }}>Validez oferta: {conditions.validez}</p>
            <p style={{ margin: '1mm 0' }}>Forma de pago: {conditions.pago}</p>
            <p style={{ margin: '1mm 0' }}>Tiempo de entrega: {conditions.entrega}</p>
            <p style={{ marginTop: '4mm', fontStyle: 'italic' }}>* Precios sujetos a cambios segun stock disponible.</p>
          </div>
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center' }}>
            <div style={{ width: '40mm', borderBottom: '1px solid black', marginBottom: '2mm' }}></div>
            <div style={{ fontWeight: 'bold', fontSize: '11px' }}>{user.name}</div>
            <div style={{ color: '#888' }}>{user.role}</div>
            <div style={{ color: '#888' }}>{user.phone}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// === PROPUESTAS VIEW ===
const PropuestasView = ({ quotes, onUpdateQuote }: { quotes: Quote[], onUpdateQuote: (quote: Quote) => void }) => {
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>('todas')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredQuotes = quotes.filter(q => {
    const matchesStatus = filterStatus === 'todas' || q.status === filterStatus
    const matchesSearch = q.numero.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          q.cliente.empresa.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const getStatusBadge = (status: Quote['status']) => {
    const styles = {
      borrador: 'bg-slate-100 text-slate-700',
      enviada: 'bg-amber-100 text-amber-700',
      aprobada: 'bg-emerald-100 text-emerald-700',
      rechazada: 'bg-red-100 text-red-700',
      vencida: 'bg-slate-100 text-slate-500',
    }
    const labels = {
      borrador: 'Borrador',
      enviada: 'Enviada',
      aprobada: 'Aprobada',
      rechazada: 'Rechazada',
      vencida: 'Vencida',
    }
    return <Badge className={styles[status]}>{labels[status]}</Badge>
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Propuestas</h1>
          <p className="text-slate-500">Gestiona todas tus cotizaciones</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <Input 
                placeholder="Buscar por numero o cliente..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <div className="flex items-center gap-2">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas</SelectItem>
                  <SelectItem value="borrador">Borrador</SelectItem>
                  <SelectItem value="enviada">Enviada</SelectItem>
                  <SelectItem value="aprobada">Aprobada</SelectItem>
                  <SelectItem value="rechazada">Rechazada</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Numero</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredQuotes.map((quote) => (
                <TableRow key={quote.id} className="cursor-pointer hover:bg-slate-50">
                  <TableCell className="font-medium">{quote.numero}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{quote.cliente.empresa}</p>
                      <p className="text-xs text-slate-500">{quote.cliente.contacto}</p>
                    </div>
                  </TableCell>
                  <TableCell>{fmtDate(quote.fechaCreacion)}</TableCell>
                  <TableCell className="font-bold">{fmt(quote.total)}</TableCell>
                  <TableCell>{getStatusBadge(quote.status)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedQuote(quote)}>
                          <Eye size={14} className="mr-2" /> Ver detalle
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => {
                          onUpdateQuote({ ...quote, status: 'enviada' })
                          toast.success("Cotizacion marcada como enviada")
                        }}>
                          <Send size={14} className="mr-2" /> Marcar enviada
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => {
                          onUpdateQuote({ ...quote, status: 'aprobada' })
                          toast.success("Cotizacion aprobada!")
                        }}>
                          <CheckCircle2 size={14} className="mr-2" /> Marcar aprobada
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600" onClick={() => {
                          onUpdateQuote({ ...quote, status: 'rechazada' })
                          toast.error("Cotizacion rechazada")
                        }}>
                          <X size={14} className="mr-2" /> Marcar rechazada
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredQuotes.length === 0 && (
            <div className="text-center py-10 text-slate-500">
              No se encontraron cotizaciones
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quote Detail Dialog */}
      <Dialog open={!!selectedQuote} onOpenChange={() => setSelectedQuote(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detalle de Cotizacion {selectedQuote?.numero}</DialogTitle>
            <DialogDescription>
              {selectedQuote?.cliente.empresa} - {getStatusBadge(selectedQuote?.status || 'borrador')}
            </DialogDescription>
          </DialogHeader>
          {selectedQuote && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-slate-500">Cliente:</span> <span className="font-medium">{selectedQuote.cliente.empresa}</span></div>
                <div><span className="text-slate-500">Contacto:</span> <span className="font-medium">{selectedQuote.cliente.contacto}</span></div>
                <div><span className="text-slate-500">Fecha:</span> <span className="font-medium">{fmtDate(selectedQuote.fechaCreacion)}</span></div>
                <div><span className="text-slate-500">Vence:</span> <span className="font-medium">{fmtDate(selectedQuote.fechaVencimiento)}</span></div>
              </div>
              <Separator />
              <div className="space-y-2">
                <h4 className="font-semibold">Productos</h4>
                {selectedQuote.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <img src={item.img} alt="" className="w-10 h-10 rounded object-cover" />
                      <div>
                        <p className="font-medium text-sm">{item.desc}</p>
                        <p className="text-xs text-slate-500">{item.qty} x {fmt(item.price)}</p>
                      </div>
                    </div>
                    <p className="font-bold">{fmt(item.qty * item.price)}</p>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="flex justify-end">
                <div className="text-right space-y-1">
                  <div className="text-sm text-slate-500">Subtotal: {fmt(selectedQuote.subtotal)}</div>
                  <div className="text-sm text-slate-500">IVA: {fmt(selectedQuote.iva)}</div>
                  <div className="text-xl font-bold">Total: {fmt(selectedQuote.total)}</div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

// === MAILING VIEW ===
const MailingView = ({ user, emails, setEmails }: { user: User, emails: EmailMessage[], setEmails: React.Dispatch<React.SetStateAction<EmailMessage[]>> }) => {
  const [selectedEmail, setSelectedEmail] = useState<EmailMessage | null>(null)
  const [activeFolder, setActiveFolder] = useState<'inbox' | 'sent' | 'drafts' | 'trash'>('inbox')
  const [composing, setComposing] = useState(false)
  const [newEmail, setNewEmail] = useState({ to: '', subject: '', body: '' })

  const filteredEmails = emails.filter(e => e.folder === activeFolder)
  const unreadCount = emails.filter(e => e.folder === 'inbox' && !e.read).length

  const handleSendEmail = () => {
    if (!newEmail.to || !newEmail.subject) {
      toast.error("Completa destinatario y asunto")
      return
    }

    const email: EmailMessage = {
      id: Date.now().toString(),
      from: user.email,
      to: newEmail.to,
      subject: newEmail.subject,
      body: newEmail.body,
      date: new Date().toISOString(),
      read: true,
      starred: false,
      folder: 'sent'
    }

    setEmails([email, ...emails])
    setNewEmail({ to: '', subject: '', body: '' })
    setComposing(false)
    toast.success("Correo enviado exitosamente")
  }

  const markAsRead = (id: string) => {
    setEmails(emails.map(e => e.id === id ? { ...e, read: true } : e))
  }

  const toggleStar = (id: string) => {
    setEmails(emails.map(e => e.id === id ? { ...e, starred: !e.starred } : e))
  }

  const moveToTrash = (id: string) => {
    setEmails(emails.map(e => e.id === id ? { ...e, folder: 'trash' } : e))
    setSelectedEmail(null)
    toast.success("Correo movido a papelera")
  }

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-56 border-r border-slate-200 p-4 space-y-4 bg-slate-50">
        <Button onClick={() => setComposing(true)} className="w-full gap-2">
          <Plus size={16} /> Redactar
        </Button>
        
        <div className="space-y-1">
          <button 
            onClick={() => setActiveFolder('inbox')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${activeFolder === 'inbox' ? 'bg-blue-100 text-blue-700' : 'hover:bg-slate-100'}`}
          >
            <span className="flex items-center gap-2"><Inbox size={16} /> Bandeja de entrada</span>
            {unreadCount > 0 && <Badge variant="secondary" className="text-xs">{unreadCount}</Badge>}
          </button>
          <button 
            onClick={() => setActiveFolder('sent')}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${activeFolder === 'sent' ? 'bg-blue-100 text-blue-700' : 'hover:bg-slate-100'}`}
          >
            <SendHorizontal size={16} /> Enviados
          </button>
          <button 
            onClick={() => setActiveFolder('drafts')}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${activeFolder === 'drafts' ? 'bg-blue-100 text-blue-700' : 'hover:bg-slate-100'}`}
          >
            <FileText size={16} /> Borradores
          </button>
          <button 
            onClick={() => setActiveFolder('trash')}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${activeFolder === 'trash' ? 'bg-blue-100 text-blue-700' : 'hover:bg-slate-100'}`}
          >
            <Trash2 size={16} /> Papelera
          </button>
        </div>
      </div>

      {/* Email List */}
      <div className="w-80 border-r border-slate-200 flex flex-col">
        <div className="p-4 border-b border-slate-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <Input placeholder="Buscar correos..." className="pl-9" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          {filteredEmails.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              No hay correos en esta carpeta
            </div>
          ) : (
            filteredEmails.map((email) => (
              <button
                key={email.id}
                onClick={() => { setSelectedEmail(email); markAsRead(email.id); }}
                className={`w-full text-left p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors ${!email.read ? 'bg-blue-50/50' : ''} ${selectedEmail?.id === email.id ? 'bg-blue-100' : ''}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <button onClick={(e) => { e.stopPropagation(); toggleStar(email.id); }}>
                    <Star size={14} className={email.starred ? 'fill-amber-400 text-amber-400' : 'text-slate-300'} />
                  </button>
                  <span className={`font-medium text-sm truncate flex-1 ${!email.read ? 'font-bold' : ''}`}>
                    {activeFolder === 'sent' ? email.to : email.from}
                  </span>
                </div>
                <p className={`text-sm truncate ${!email.read ? 'font-semibold text-slate-800' : 'text-slate-600'}`}>{email.subject}</p>
                <p className="text-xs text-slate-400 mt-1">{new Date(email.date).toLocaleDateString('es-CL')}</p>
              </button>
            ))
          )}
        </ScrollArea>
      </div>

      {/* Email Content */}
      <div className="flex-1 flex flex-col">
        {selectedEmail ? (
          <>
            <div className="p-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-lg">{selectedEmail.subject}</h2>
                <p className="text-sm text-slate-500">
                  De: {selectedEmail.from} | {new Date(selectedEmail.date).toLocaleString('es-CL')}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={() => {
                  setComposing(true)
                  setNewEmail({ to: selectedEmail.from, subject: `Re: ${selectedEmail.subject}`, body: '' })
                }}>
                  <RefreshCw size={14} className="mr-2" /> Responder
                </Button>
                <Button variant="outline" size="sm" onClick={() => moveToTrash(selectedEmail.id)}>
                  <Trash2 size={14} />
                </Button>
              </div>
            </div>
            <ScrollArea className="flex-1 p-6">
              <div className="whitespace-pre-wrap text-slate-700">{selectedEmail.body}</div>
            </ScrollArea>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400">
            <div className="text-center">
              <Mail size={48} strokeWidth={1} className="mx-auto mb-2" />
              <p>Selecciona un correo para leerlo</p>
            </div>
          </div>
        )}
      </div>

      {/* Compose Dialog */}
      <Dialog open={composing} onOpenChange={setComposing}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Nuevo Correo</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input 
              placeholder="Para:" 
              value={newEmail.to} 
              onChange={e => setNewEmail({...newEmail, to: e.target.value})}
            />
            <Input 
              placeholder="Asunto:" 
              value={newEmail.subject} 
              onChange={e => setNewEmail({...newEmail, subject: e.target.value})}
            />
            <Textarea 
              placeholder="Escribe tu mensaje..." 
              value={newEmail.body} 
              onChange={e => setNewEmail({...newEmail, body: e.target.value})}
              rows={10}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setComposing(false)}>Cancelar</Button>
            <Button onClick={handleSendEmail}>
              <Send size={16} className="mr-2" /> Enviar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// === CLIENTES VIEW ===
const ClientesView = ({ clients, setClients }: { clients: Client[], setClients: React.Dispatch<React.SetStateAction<Client[]>> }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<string>('todos')
  const [editingClient, setEditingClient] = useState<Client | null>(null)
  const [isAddingClient, setIsAddingClient] = useState(false)
  const [newClient, setNewClient] = useState<Partial<Client>>({
    empresa: '', rut: '', contacto: '', email: '', telefono: '', direccion: '', ciudad: '', status: 'prospecto'
  })

  const filteredClients = clients.filter(c => {
    const matchesSearch = c.empresa.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.contacto.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'todos' || c.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleAddClient = () => {
    if (!newClient.empresa || !newClient.email) {
      toast.error("Empresa y email son requeridos")
      return
    }

    const client: Client = {
      id: Date.now().toString(),
      empresa: newClient.empresa || '',
      rut: newClient.rut || '',
      contacto: newClient.contacto || '',
      email: newClient.email || '',
      telefono: newClient.telefono || '',
      direccion: newClient.direccion || '',
      ciudad: newClient.ciudad || '',
      status: (newClient.status as Client['status']) || 'prospecto',
      cotizaciones: 0,
      totalVentas: 0,
      ultimaActividad: new Date().toISOString().split('T')[0]
    }

    setClients([client, ...clients])
    setNewClient({ empresa: '', rut: '', contacto: '', email: '', telefono: '', direccion: '', ciudad: '', status: 'prospecto' })
    setIsAddingClient(false)
    toast.success("Cliente agregado exitosamente")
  }

  const handleUpdateClient = () => {
    if (!editingClient) return
    setClients(clients.map(c => c.id === editingClient.id ? editingClient : c))
    setEditingClient(null)
    toast.success("Cliente actualizado")
  }

  const handleDeleteClient = (id: string) => {
    setClients(clients.filter(c => c.id !== id))
    toast.success("Cliente eliminado")
  }

  const getStatusBadge = (status: Client['status']) => {
    const styles = {
      activo: 'bg-emerald-100 text-emerald-700',
      inactivo: 'bg-slate-100 text-slate-600',
      prospecto: 'bg-blue-100 text-blue-700',
    }
    return <Badge className={styles[status]}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clientes</h1>
          <p className="text-slate-500">{clients.length} clientes registrados</p>
        </div>
        <Button onClick={() => setIsAddingClient(true)}>
          <UserPlus size={16} className="mr-2" /> Nuevo Cliente
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <Input 
                placeholder="Buscar por empresa o contacto..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Todos</SelectItem>
                <SelectItem value="activo">Activos</SelectItem>
                <SelectItem value="inactivo">Inactivos</SelectItem>
                <SelectItem value="prospecto">Prospectos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Empresa</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Cotizaciones</TableHead>
                <TableHead>Total Ventas</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
                        {client.empresa.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium">{client.empresa}</p>
                        <p className="text-xs text-slate-500">{client.rut}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{client.contacto}</TableCell>
                  <TableCell>
                    <a href={`mailto:${client.email}`} className="text-blue-600 hover:underline text-sm">
                      {client.email}
                    </a>
                  </TableCell>
                  <TableCell>{client.cotizaciones}</TableCell>
                  <TableCell className="font-medium">{fmt(client.totalVentas)}</TableCell>
                  <TableCell>{getStatusBadge(client.status)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal size={16} />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setEditingClient(client)}>
                          <Edit3 size={14} className="mr-2" /> Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteClient(client.id)}>
                          <Trash2 size={14} className="mr-2" /> Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Client Dialog */}
      <Dialog open={isAddingClient} onOpenChange={setIsAddingClient}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nuevo Cliente</DialogTitle>
            <DialogDescription>Ingresa los datos del nuevo cliente</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <Input placeholder="Empresa *" value={newClient.empresa} onChange={e => setNewClient({...newClient, empresa: e.target.value})} />
            <Input placeholder="RUT" value={newClient.rut} onChange={e => setNewClient({...newClient, rut: e.target.value})} />
            <Input placeholder="Contacto" value={newClient.contacto} onChange={e => setNewClient({...newClient, contacto: e.target.value})} />
            <Input placeholder="Email *" value={newClient.email} onChange={e => setNewClient({...newClient, email: e.target.value})} />
            <Input placeholder="Telefono" value={newClient.telefono} onChange={e => setNewClient({...newClient, telefono: e.target.value})} />
            <Input placeholder="Ciudad" value={newClient.ciudad} onChange={e => setNewClient({...newClient, ciudad: e.target.value})} />
            <Input placeholder="Direccion" value={newClient.direccion} onChange={e => setNewClient({...newClient, direccion: e.target.value})} className="col-span-2" />
            <Select value={newClient.status} onValueChange={v => setNewClient({...newClient, status: v as Client['status']})}>
              <SelectTrigger>
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prospecto">Prospecto</SelectItem>
                <SelectItem value="activo">Activo</SelectItem>
                <SelectItem value="inactivo">Inactivo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddingClient(false)}>Cancelar</Button>
            <Button onClick={handleAddClient}>Guardar Cliente</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Client Dialog */}
      <Dialog open={!!editingClient} onOpenChange={() => setEditingClient(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar Cliente</DialogTitle>
          </DialogHeader>
          {editingClient && (
            <div className="grid grid-cols-2 gap-4">
              <Input placeholder="Empresa" value={editingClient.empresa} onChange={e => setEditingClient({...editingClient, empresa: e.target.value})} />
              <Input placeholder="RUT" value={editingClient.rut} onChange={e => setEditingClient({...editingClient, rut: e.target.value})} />
              <Input placeholder="Contacto" value={editingClient.contacto} onChange={e => setEditingClient({...editingClient, contacto: e.target.value})} />
              <Input placeholder="Email" value={editingClient.email} onChange={e => setEditingClient({...editingClient, email: e.target.value})} />
              <Input placeholder="Telefono" value={editingClient.telefono} onChange={e => setEditingClient({...editingClient, telefono: e.target.value})} />
              <Input placeholder="Ciudad" value={editingClient.ciudad} onChange={e => setEditingClient({...editingClient, ciudad: e.target.value})} />
              <Select value={editingClient.status} onValueChange={v => setEditingClient({...editingClient, status: v as Client['status']})}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="prospecto">Prospecto</SelectItem>
                  <SelectItem value="activo">Activo</SelectItem>
                  <SelectItem value="inactivo">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingClient(null)}>Cancelar</Button>
            <Button onClick={handleUpdateClient}>Guardar Cambios</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// === PROVEEDORES VIEW ===
const ProveedoresView = ({ suppliers, setSuppliers }: { suppliers: Supplier[], setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>> }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [isAddingSupplier, setIsAddingSupplier] = useState(false)
  const [newSupplier, setNewSupplier] = useState<Partial<Supplier>>({
    empresa: '', rut: '', contacto: '', email: '', telefono: '', categoria: '', status: 'activo', calificacion: 4
  })

  const filteredSuppliers = suppliers.filter(s => 
    s.empresa.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddSupplier = () => {
    if (!newSupplier.empresa || !newSupplier.email) {
      toast.error("Empresa y email son requeridos")
      return
    }

    const supplier: Supplier = {
      id: Date.now().toString(),
      empresa: newSupplier.empresa || '',
      rut: newSupplier.rut || '',
      contacto: newSupplier.contacto || '',
      email: newSupplier.email || '',
      telefono: newSupplier.telefono || '',
      categoria: newSupplier.categoria || '',
      productos: [],
      calificacion: newSupplier.calificacion || 4,
      status: (newSupplier.status as Supplier['status']) || 'activo'
    }

    setSuppliers([supplier, ...suppliers])
    setNewSupplier({ empresa: '', rut: '', contacto: '', email: '', telefono: '', categoria: '', status: 'activo', calificacion: 4 })
    setIsAddingSupplier(false)
    toast.success("Proveedor agregado exitosamente")
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Proveedores</h1>
          <p className="text-slate-500">{suppliers.length} proveedores registrados</p>
        </div>
        <Button onClick={() => setIsAddingSupplier(true)}>
          <Plus size={16} className="mr-2" /> Nuevo Proveedor
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSuppliers.map((supplier) => (
          <Card key={supplier.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white font-bold">
                    {supplier.empresa.charAt(0)}
                  </div>
                  <div>
                    <CardTitle className="text-base">{supplier.empresa}</CardTitle>
                    <CardDescription>{supplier.categoria}</CardDescription>
                  </div>
                </div>
                <Badge variant={supplier.status === 'activo' ? 'default' : 'secondary'}>
                  {supplier.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Users size={14} />
                {supplier.contacto}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Mail size={14} />
                <a href={`mailto:${supplier.email}`} className="text-blue-600 hover:underline">{supplier.email}</a>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone size={14} />
                {supplier.telefono}
              </div>
              <div className="flex items-center gap-1 pt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} className={i < Math.floor(supplier.calificacion) ? 'fill-amber-400 text-amber-400' : 'text-slate-200'} />
                ))}
                <span className="text-sm text-slate-500 ml-1">{supplier.calificacion}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Supplier Dialog */}
      <Dialog open={isAddingSupplier} onOpenChange={setIsAddingSupplier}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nuevo Proveedor</DialogTitle>
            <DialogDescription>Ingresa los datos del nuevo proveedor</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <Input placeholder="Empresa *" value={newSupplier.empresa} onChange={e => setNewSupplier({...newSupplier, empresa: e.target.value})} />
            <Input placeholder="RUT" value={newSupplier.rut} onChange={e => setNewSupplier({...newSupplier, rut: e.target.value})} />
            <Input placeholder="Contacto" value={newSupplier.contacto} onChange={e => setNewSupplier({...newSupplier, contacto: e.target.value})} />
            <Input placeholder="Email *" value={newSupplier.email} onChange={e => setNewSupplier({...newSupplier, email: e.target.value})} />
            <Input placeholder="Telefono" value={newSupplier.telefono} onChange={e => setNewSupplier({...newSupplier, telefono: e.target.value})} />
            <Input placeholder="Categoria" value={newSupplier.categoria} onChange={e => setNewSupplier({...newSupplier, categoria: e.target.value})} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddingSupplier(false)}>Cancelar</Button>
            <Button onClick={handleAddSupplier}>Guardar Proveedor</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// === PRODUCTOS VIEW ===
const ProductosView = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [products] = useState(PRODUCTS_DB)
  const [selectedCategory, setSelectedCategory] = useState('todas')

  const categories = ['todas', ...Array.from(new Set(products.map(p => p.category)))]

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.productCode.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'todas' || p.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Catalogo de Productos</h1>
          <p className="text-slate-500">{products.length} productos disponibles</p>
        </div>
        <Button>
          <Plus size={16} className="mr-2" /> Nuevo Producto
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <Input 
            placeholder="Buscar productos..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Categoria" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(cat => (
              <SelectItem key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredProducts.map((product) => (
          <Card key={product.productCode} className="overflow-hidden hover:shadow-lg transition-shadow group">
            <div className="aspect-square relative bg-slate-100">
              <img src={product.img} alt={product.title} className="w-full h-full object-cover" />
              <Badge className="absolute top-2 left-2 bg-black/70">{product.productCode}</Badge>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-sm line-clamp-2 mb-2">{product.title}</h3>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-blue-600">{fmt(product.price)}</span>
                <Badge variant="outline">{product.category}</Badge>
              </div>
              <div className="flex items-center justify-between mt-3 text-sm text-slate-500">
                <span>Stock: {product.stock}</span>
                <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <Edit3 size={14} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// === USERS MANAGER VIEW (Admin) ===
const UsersManagerView = ({ users }: { users: User[] }) => {
  const [isAddingUser, setIsAddingUser] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestion de Usuarios</h1>
          <p className="text-slate-500">{users.length} usuarios registrados</p>
        </div>
        <Button onClick={() => setIsAddingUser(true)}>
          <UserPlus size={16} className="mr-2" /> Nuevo Usuario
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user) => (
          <Card key={user.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarFallback className={`${user.color} text-white text-lg`}>{user.avatar}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-bold">{user.name}</h3>
                  <p className="text-sm text-slate-500">{user.role}</p>
                  <p className="text-xs text-slate-400">{user.email}</p>
                  {user.department && (
                    <Badge variant="outline" className="mt-2 text-xs">{user.department}</Badge>
                  )}
                  {user.isAdmin && (
                    <Badge className="mt-2 ml-1 bg-violet-100 text-violet-700 text-xs">Admin</Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => setEditingUser(user)}>
                  <Edit3 size={14} className="mr-1" /> Editar
                </Button>
                <Button variant="outline" size="sm">
                  <Lock size={14} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add/Edit User Dialog */}
      <Dialog open={isAddingUser || !!editingUser} onOpenChange={() => { setIsAddingUser(false); setEditingUser(null); }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}</DialogTitle>
            <DialogDescription>Completa el formulario con los datos del empleado</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 flex justify-center">
              <div className="relative">
                <Avatar className="w-24 h-24">
                  <AvatarFallback className="bg-slate-200 text-slate-500">
                    <Camera size={32} />
                  </AvatarFallback>
                </Avatar>
                <Button size="sm" className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-xs">
                  Subir Foto
                </Button>
              </div>
            </div>
            <Input placeholder="Nombre completo *" />
            <Input placeholder="Email *" type="email" />
            <Input placeholder="Telefono" />
            <Input placeholder="Cargo" />
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Departamento" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="direccion">Direccion</SelectItem>
                <SelectItem value="comercial">Comercial</SelectItem>
                <SelectItem value="operaciones">Operaciones</SelectItem>
                <SelectItem value="it">IT</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Rol en sistema" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Administrador</SelectItem>
                <SelectItem value="gerente">Gerente</SelectItem>
                <SelectItem value="vendedor">Vendedor</SelectItem>
                <SelectItem value="soporte">Soporte</SelectItem>
              </SelectContent>
            </Select>
            <Input placeholder="Fecha de ingreso" type="date" />
            <div className="flex items-center gap-2">
              <Checkbox id="isAdmin" />
              <Label htmlFor="isAdmin">Acceso administrativo MAD.ceo</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setIsAddingUser(false); setEditingUser(null); }}>Cancelar</Button>
            <Button onClick={() => { toast.success("Usuario guardado"); setIsAddingUser(false); setEditingUser(null); }}>
              Guardar Usuario
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// === THEME SETTINGS VIEW (Admin) ===
const ThemeSettingsView = () => {
  const [theme, setTheme] = useState<ThemeSettings>({
    mode: 'light',
    primaryColor: '#3b82f6',
    density: 'normal',
    sidebarCollapsed: false
  })

  const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899', '#84cc16']

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tema y Apariencia</h1>
        <p className="text-slate-500">Personaliza la apariencia del sistema</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Modo de Color</CardTitle>
          <CardDescription>Selecciona tu preferencia de tema</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            {[
              { mode: 'light', icon: Sun, label: 'Claro' },
              { mode: 'dark', icon: Moon, label: 'Oscuro' },
              { mode: 'system', icon: Monitor, label: 'Sistema' }
            ].map(({ mode, icon: Icon, label }) => (
              <button
                key={mode}
                onClick={() => setTheme({ ...theme, mode: mode as ThemeSettings['mode'] })}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all flex-1 ${
                  theme.mode === mode ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <Icon size={24} className={theme.mode === mode ? 'text-blue-500' : 'text-slate-500'} />
                <span className={`text-sm font-medium ${theme.mode === mode ? 'text-blue-700' : 'text-slate-600'}`}>{label}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Color Primario</CardTitle>
          <CardDescription>Elige el color principal de la interfaz</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            {colors.map((color) => (
              <button
                key={color}
                onClick={() => setTheme({ ...theme, primaryColor: color })}
                className={`w-10 h-10 rounded-full transition-transform ${
                  theme.primaryColor === color ? 'ring-2 ring-offset-2 ring-slate-900 scale-110' : 'hover:scale-105'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Densidad de UI</CardTitle>
          <CardDescription>Ajusta el espaciado de los elementos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            {[
              { density: 'compact', label: 'Compacto' },
              { density: 'normal', label: 'Normal' },
              { density: 'comfortable', label: 'Espacioso' }
            ].map(({ density, label }) => (
              <button
                key={density}
                onClick={() => setTheme({ ...theme, density: density as ThemeSettings['density'] })}
                className={`flex-1 p-3 rounded-lg border-2 transition-all ${
                  theme.density === density ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <span className={`text-sm font-medium ${theme.density === density ? 'text-blue-700' : 'text-slate-600'}`}>{label}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Preferencias de Sidebar</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <Label>Sidebar colapsado por defecto</Label>
              <p className="text-sm text-slate-500">El menu lateral se mostrara minimizado</p>
            </div>
            <Switch 
              checked={theme.sidebarCollapsed} 
              onCheckedChange={v => setTheme({ ...theme, sidebarCollapsed: v })} 
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={() => toast.success("Preferencias guardadas")}>
          <Save size={16} className="mr-2" /> Guardar Cambios
        </Button>
      </div>
    </div>
  )
}

// === MEDIA MANAGER VIEW (Admin) ===
const MediaManagerView = () => {
  const [assets] = useState<MediaAsset[]>(INITIAL_MEDIA)
  const [filter, setFilter] = useState<'all' | 'logo' | 'product' | 'banner'>('all')

  const filteredAssets = filter === 'all' ? assets : assets.filter(a => a.type === filter)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestor de Medios</h1>
          <p className="text-slate-500">{assets.length} archivos subidos</p>
        </div>
        <Button>
          <Upload size={16} className="mr-2" /> Subir Archivo
        </Button>
      </div>

      <div className="flex gap-2">
        {['all', 'logo', 'product', 'banner'].map((type) => (
          <Button
            key={type}
            variant={filter === type ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(type as typeof filter)}
          >
            {type === 'all' ? 'Todos' : type.charAt(0).toUpperCase() + type.slice(1) + 's'}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {filteredAssets.map((asset) => (
          <Card key={asset.id} className="overflow-hidden group">
            <div className="aspect-square bg-slate-100 relative">
              <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                <ImageIcon size={48} strokeWidth={1} />
              </div>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button size="sm" variant="secondary">
                  <Eye size={14} />
                </Button>
                <Button size="sm" variant="secondary">
                  <Download size={14} />
                </Button>
                <Button size="sm" variant="destructive">
                  <Trash2 size={14} />
                </Button>
              </div>
            </div>
            <CardContent className="p-3">
              <p className="font-medium text-sm truncate">{asset.name}</p>
              <div className="flex items-center justify-between mt-1">
                <Badge variant="outline" className="text-xs">{asset.type}</Badge>
                <span className="text-xs text-slate-400">{asset.size}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// === JSON MANAGER VIEW (Admin) ===
const JsonManagerView = () => {
  const [jsonContent, setJsonContent] = useState(JSON.stringify(PRODUCTS_DB, null, 2))
  const [isValid, setIsValid] = useState(true)

  const validateJson = (content: string) => {
    try {
      JSON.parse(content)
      setIsValid(true)
    } catch {
      setIsValid(false)
    }
  }

  const handleChange = (value: string) => {
    setJsonContent(value)
    validateJson(value)
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">JSON de Productos</h1>
          <p className="text-slate-500">Edita el catalogo de productos en formato JSON</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={isValid ? 'default' : 'destructive'} className="gap-1">
            {isValid ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
            {isValid ? 'JSON Valido' : 'JSON Invalido'}
          </Badge>
          <Button variant="outline" onClick={() => {
            try {
              setJsonContent(JSON.stringify(JSON.parse(jsonContent), null, 2))
              toast.success("JSON formateado")
            } catch {
              toast.error("No se puede formatear JSON invalido")
            }
          }}>
            <FileCode size={16} className="mr-2" /> Formatear
          </Button>
          <Button disabled={!isValid} onClick={() => toast.success("JSON sincronizado con la base de datos")}>
            <RefreshCw size={16} className="mr-2" /> Sincronizar
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Textarea
            value={jsonContent}
            onChange={e => handleChange(e.target.value)}
            className={`min-h-[500px] font-mono text-sm border-0 rounded-xl resize-none ${!isValid ? 'bg-red-50' : ''}`}
            placeholder="Ingresa el JSON de productos..."
          />
        </CardContent>
      </Card>

      <div className="flex justify-between text-sm text-slate-500">
        <span>{PRODUCTS_DB.length} productos en el catalogo</span>
        <span>Ultima sincronizacion: hace 5 minutos</span>
      </div>
    </div>
  )
}

// === UF & TEMPLATES VIEW (Admin) ===
const UfTemplatesView = () => {
  const [ufValue, setUfValue] = useState('37.845,12')
  const [templates] = useState<DocumentTemplate[]>(INITIAL_TEMPLATES)

  const getTypeIcon = (type: DocumentTemplate['type']) => {
    switch (type) {
      case 'quote': return Calculator
      case 'invoice': return CreditCard
      case 'letter': return FileText
      case 'email': return Mail
      default: return FileText
    }
  }

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Valor UF y Plantillas</h1>
        <p className="text-slate-500">Configura el valor UF y gestiona plantillas de documentos</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <DollarSign size={18} className="text-emerald-500" />
            Valor UF Actual
          </CardTitle>
          <CardDescription>Este valor se usara en los calculos de cotizaciones y facturas</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-xs">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <Input
                value={ufValue}
                onChange={e => setUfValue(e.target.value)}
                className="pl-8 text-lg font-bold"
              />
            </div>
            <Button onClick={() => toast.success("Valor UF actualizado")}>
              <Save size={16} className="mr-2" /> Guardar
            </Button>
            <Button variant="outline" onClick={() => toast.info("Obteniendo valor UF del SII...")}>
              <RefreshCw size={16} className="mr-2" /> Actualizar desde SII
            </Button>
          </div>
          <p className="text-xs text-slate-500 mt-2">Ultima actualizacion: 15 de Enero, 2024</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">Plantillas de Documentos</CardTitle>
              <CardDescription>Gestiona las plantillas de cotizaciones, facturas y correos</CardDescription>
            </div>
            <Button>
              <Plus size={16} className="mr-2" /> Nueva Plantilla
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {templates.map((template) => {
              const Icon = getTypeIcon(template.type)
              return (
                <div
                  key={template.id}
                  className="flex items-center justify-between p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                      <Icon size={20} className="text-slate-600" />
                    </div>
                    <div>
                      <p className="font-medium">{template.name}</p>
                      <p className="text-xs text-slate-500">Modificado: {template.lastModified}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={template.status === 'active' ? 'default' : 'secondary'}>
                      {template.status === 'active' ? 'Activa' : 'Borrador'}
                    </Badge>
                    <Button variant="outline" size="sm">
                      <Edit3 size={14} className="mr-1" /> Editar
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// === CONFIGURACION VIEW ===
const ConfiguracionView = ({ user }: { user: User }) => {
  const [settings, setSettings] = useState({
    nombreEmpresa: 'DFS Corporativos',
    rut: '76.XXX.XXX-X',
    direccion: 'Santiago, Chile',
    telefono: '+569 9887 4637',
    email: 'contacto@dfscorporativos.cl',
    web: 'www.dfscorporativos.cl',
    ivaDefault: true,
    validezDefault: '15',
    notificaciones: true,
    emailNotificaciones: true
  })

  const handleSave = () => {
    toast.success("Configuracion guardada exitosamente")
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Configuracion</h1>
        <p className="text-slate-500">Administra la configuracion de tu cuenta y empresa</p>
      </div>

      <Tabs defaultValue="empresa">
        <TabsList>
          <TabsTrigger value="empresa">Empresa</TabsTrigger>
          <TabsTrigger value="cotizaciones">Cotizaciones</TabsTrigger>
          <TabsTrigger value="notificaciones">Notificaciones</TabsTrigger>
          <TabsTrigger value="perfil">Mi Perfil</TabsTrigger>
        </TabsList>

        <TabsContent value="empresa" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Datos de la Empresa</CardTitle>
              <CardDescription>Esta informacion aparecera en tus cotizaciones y documentos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Nombre de la Empresa</Label>
                  <Input value={settings.nombreEmpresa} onChange={e => setSettings({...settings, nombreEmpresa: e.target.value})} />
                </div>
                <div>
                  <Label>RUT</Label>
                  <Input value={settings.rut} onChange={e => setSettings({...settings, rut: e.target.value})} />
                </div>
                <div>
                  <Label>Telefono</Label>
                  <Input value={settings.telefono} onChange={e => setSettings({...settings, telefono: e.target.value})} />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input value={settings.email} onChange={e => setSettings({...settings, email: e.target.value})} />
                </div>
                <div>
                  <Label>Sitio Web</Label>
                  <Input value={settings.web} onChange={e => setSettings({...settings, web: e.target.value})} />
                </div>
                <div>
                  <Label>Direccion</Label>
                  <Input value={settings.direccion} onChange={e => setSettings({...settings, direccion: e.target.value})} />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cotizaciones" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Configuracion de Cotizaciones</CardTitle>
              <CardDescription>Valores por defecto para nuevas cotizaciones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Aplicar IVA por defecto</Label>
                  <p className="text-sm text-slate-500">Las nuevas cotizaciones incluiran IVA automaticamente</p>
                </div>
                <Switch checked={settings.ivaDefault} onCheckedChange={v => setSettings({...settings, ivaDefault: v})} />
              </div>
              <Separator />
              <div>
                <Label>Dias de validez por defecto</Label>
                <Select value={settings.validezDefault} onValueChange={v => setSettings({...settings, validezDefault: v})}>
                  <SelectTrigger className="w-48 mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7">7 dias</SelectItem>
                    <SelectItem value="15">15 dias</SelectItem>
                    <SelectItem value="30">30 dias</SelectItem>
                    <SelectItem value="60">60 dias</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notificaciones" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Preferencias de Notificaciones</CardTitle>
              <CardDescription>Configura como quieres recibir alertas</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Notificaciones en la app</Label>
                  <p className="text-sm text-slate-500">Recibe notificaciones dentro de la plataforma</p>
                </div>
                <Switch checked={settings.notificaciones} onCheckedChange={v => setSettings({...settings, notificaciones: v})} />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <Label>Notificaciones por email</Label>
                  <p className="text-sm text-slate-500">Recibe un email cuando haya actividad importante</p>
                </div>
                <Switch checked={settings.emailNotificaciones} onCheckedChange={v => setSettings({...settings, emailNotificaciones: v})} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="perfil" className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Mi Perfil</CardTitle>
              <CardDescription>Tu informacion personal</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-20 h-20">
                  <AvatarFallback className={`${user.color} text-white text-xl`}>{user.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-bold text-lg">{user.name}</h3>
                  <p className="text-slate-500">{user.role}</p>
                  <p className="text-sm text-slate-400">{user.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button onClick={handleSave}>
          <Save size={16} className="mr-2" /> Guardar Cambios
        </Button>
      </div>
    </div>
  )
}

// === MAIN APP ===
export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [activeModule, setActiveModule] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isAdminView, setIsAdminView] = useState(false)
  
  // State for data
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS)
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS)
  const [quotes, setQuotes] = useState<Quote[]>(INITIAL_QUOTES)
  const [emails, setEmails] = useState<EmailMessage[]>(INITIAL_EMAILS)
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS)
  const [widgets, setWidgets] = useState<DashboardWidget[]>(INITIAL_WIDGETS)

  const handleSaveQuote = (quote: Quote) => {
    setQuotes([quote, ...quotes])
  }

  const handleUpdateQuote = (updatedQuote: Quote) => {
    setQuotes(quotes.map(q => q.id === updatedQuote.id ? updatedQuote : q))
  }

  const handleMarkNotificationRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n))
  }

  // Get user role for module filtering
  const getUserRole = (userId: string) => {
    const user = USERS.find(u => u.id === userId)
    if (user?.isAdmin) return 'MAD_ADMIN'
    if (userId === '1') return 'GERENTE_GENERAL'
    if (userId === '2') return 'GERENTE_COMERCIAL'
    return 'SOPORTE_DEV'
  }

  const isAdmin = currentUser?.isAdmin || false

  // Login Screen
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <Toaster />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-slate-900 rounded-3xl shadow-2xl p-10 border border-slate-800 text-center"
        >
          <LogoDFS className="h-16 mx-auto mb-8" textColor="text-white" />
          <h2 className="text-xl font-semibold text-white mb-2">Portal de Administracion</h2>
          <p className="text-slate-400 mb-8 text-sm">Selecciona tu cuenta para ingresar</p>
          
          <div className="space-y-3">
            {USERS.map((user) => (
              <motion.button 
                key={user.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentUser(user)} 
                className="w-full flex items-center gap-4 bg-slate-800 hover:bg-slate-700 p-4 rounded-xl transition-all border border-slate-700 hover:border-slate-600"
              >
                <Avatar>
                  <AvatarFallback className={`${user.color} text-white`}>{user.avatar}</AvatarFallback>
                </Avatar>
                <div className="text-left flex-1">
                  <p className="font-medium text-white">{user.name}</p>
                  <p className="text-xs text-slate-400">{user.role}</p>
                </div>
                {user.isAdmin && <Badge className="bg-violet-600 text-white text-xs">Admin</Badge>}
                <ChevronRight size={16} className="text-slate-500" />
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    )
  }

  const allModules = isAdmin ? [...ALL_MODULES, ...MAINTAINER_MODULES] : ALL_MODULES

  // Main App
  return (
    <div className="min-h-screen bg-slate-100 font-sans flex">
      <Toaster />
      
      {/* Mobile Menu Button */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900 rounded-lg text-white"
      >
        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside className={`bg-slate-950 text-slate-300 w-64 flex-col fixed lg:static inset-y-0 left-0 z-40 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-200 ease-in-out flex border-r border-slate-800 shadow-xl`}>
        <div className="h-20 flex items-center px-6 border-b border-slate-800">
          <LogoDFS className="h-8" />
        </div>
        
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-1">
            {ALL_MODULES.filter(m => m.allowedRoles.includes(getUserRole(currentUser.id))).map((mod) => (
              <button 
                key={mod.id} 
                onClick={() => { setActiveModule(mod.id); setIsSidebarOpen(false); }} 
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${activeModule === mod.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'hover:bg-slate-900'}`}
              >
                <mod.icon size={18} /> {mod.title}
              </button>
            ))}
          </div>

          {/* Admin Modules */}
          {isAdmin && (
            <>
              <Separator className="my-4 bg-slate-800" />
              <p className="text-[10px] uppercase tracking-wider text-slate-500 px-3 mb-2">Mantenedores</p>
              <div className="space-y-1">
                {MAINTAINER_MODULES.map((mod) => (
                  <button 
                    key={mod.id} 
                    onClick={() => { setActiveModule(mod.id); setIsSidebarOpen(false); }} 
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${activeModule === mod.id ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/50' : 'hover:bg-slate-900'}`}
                  >
                    <mod.icon size={18} /> {mod.title}
                  </button>
                ))}
              </div>
            </>
          )}
        </ScrollArea>
        
        <div className="p-4 bg-slate-900/50 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className={`${currentUser.color} text-white`}>{currentUser.avatar}</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] text-slate-500 truncate">{currentUser.role}</p>
            </div>
            <button onClick={() => setCurrentUser(null)} className="text-slate-500 hover:text-red-400 p-1 transition-colors">
              <LogOut size={16}/>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 shrink-0">
          <div className="lg:hidden w-8" />
          
          {/* Dynamic Clock */}
          <DynamicClock />

          <div className="flex items-center gap-4">
            {/* Admin View Toggle */}
            {isAdmin && (
              <div className="flex items-center gap-2 border-r border-slate-200 pr-4">
                <Label htmlFor="admin-view" className="text-xs text-slate-500">Vista Admin</Label>
                <Switch 
                  id="admin-view"
                  checked={isAdminView} 
                  onCheckedChange={setIsAdminView}
                />
              </div>
            )}

            {/* Notification Bell */}
            <NotificationBell 
              notifications={notifications}
              isAdmin={isAdmin}
              onMarkRead={handleMarkNotificationRead}
            />

            <Separator orientation="vertical" className="h-6" />
            
            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 hover:bg-slate-100 rounded-lg p-1.5 transition-colors">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className={`${currentUser.color} text-white text-xs`}>{currentUser.avatar}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium hidden md:block">{currentUser.name.split(' ')[0]}</span>
                  <ChevronDown size={14} className="text-slate-400" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setActiveModule('configuracion')}>
                  <Settings2 size={14} className="mr-2" /> Configuracion
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LifeBuoy size={14} className="mr-2" /> Soporte
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setCurrentUser(null)} className="text-red-600">
                  <LogOut size={14} className="mr-2" /> Cerrar Sesion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
              className="h-full"
            >
              {activeModule === 'dashboard' && (
                <DashboardView 
                  user={currentUser} 
                  quotes={quotes} 
                  clients={clients} 
                  suppliers={suppliers}
                  products={PRODUCTS_DB}
                  isAdminView={isAdminView}
                  widgets={widgets}
                  setWidgets={setWidgets}
                />
              )}
              {activeModule === 'cotizador' && <CotizadorView user={currentUser} onSaveQuote={handleSaveQuote} />}
              {activeModule === 'propuestas' && <PropuestasView quotes={quotes} onUpdateQuote={handleUpdateQuote} />}
              {activeModule === 'mailing' && <MailingView user={currentUser} emails={emails} setEmails={setEmails} />}
              {activeModule === 'clientes' && <ClientesView clients={clients} setClients={setClients} />}
              {activeModule === 'proveedores' && <ProveedoresView suppliers={suppliers} setSuppliers={setSuppliers} />}
              {activeModule === 'productos' && <ProductosView />}
              {activeModule === 'configuracion' && <ConfiguracionView user={currentUser} />}
              
              {/* Admin Modules */}
              {activeModule === 'users-manager' && <UsersManagerView users={USERS} />}
              {activeModule === 'theme-settings' && <ThemeSettingsView />}
              {activeModule === 'media-manager' && <MediaManagerView />}
              {activeModule === 'json-manager' && <JsonManagerView />}
              {activeModule === 'uf-templates' && <UfTemplatesView />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
