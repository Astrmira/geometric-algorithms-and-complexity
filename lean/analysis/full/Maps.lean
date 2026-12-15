import FourColor.RealPlane
import EpsNetsAnalysis.Transversals.Proof17.Hulls

namespace EpsNets3D.Transversals.Records.Atlas.Port
open FourColor.RealPlane
open scoped Classical
noncomputable section

def fromPair (z : Plane) : Point := ⟨z.1,z.2⟩
def coords (z : Point) : Plane := (z.x,z.y)
def chart (r : Region) : Set Plane := {z | r (fromPair z)}

theorem opens {r : Region} : Open r ↔ IsOpen (chart r) := by
  constructor
  · intro hr
    refine isOpen_iff_forall_mem_open.mpr fun x hx => ?_
    obtain ⟨u,t,b⟩ := hr _ hx
    exact ⟨Set.Ioo u.hspan.lo u.hspan.hi ×ˢ Set.Ioo u.vspan.lo u.vspan.hi,
      fun y h => b _ h,isOpen_Ioo.prod isOpen_Ioo,t⟩
  intro hr z t
  obtain ⟨a,h,b⟩ := Metric.isOpen_iff.mp hr (coords z) t
  refine ⟨⟨⟨z.x-a,z.x+a⟩,⟨z.y-a,z.y+a⟩⟩,?_,?_⟩
  · exact ⟨⟨sub_lt_self _ h,lt_add_of_pos_right _ h⟩,⟨sub_lt_self _ h,lt_add_of_pos_right _ h⟩⟩
  intro y g
  apply b (a:=coords y)
  simp only [inRectangle,inInterval] at g
  simp only [Metric.mem_ball,Prod.dist_eq,coords,Real.dist_eq,max_lt_iff,abs_lt]
  constructor <;> constructor <;> linarith

theorem link {r : Region} (h : IsPreconnected (chart r)) : Connected r := by
  rintro u v x y b ⟨p,k,t⟩ ⟨q,l,s⟩
  obtain ⟨a,_,m,n⟩ := h (chart u) (chart v) (opens.mp x) (opens.mp y) (fun z d => b _ d)
    ⟨coords p,t,k⟩ ⟨coords q,s,l⟩
  exact ⟨fromPair a,m,n⟩

theorem contact {r : Region} {p : Point} :
    FourColor.RealPlane.closure r p ↔ coords p ∈ _root_.closure (chart r) := by
  rw [mem_closure_iff]
  constructor
  · intro h o t b
    obtain ⟨q,y,x⟩ := h (fun z => coords z ∈ o) (opens.mpr t) b
    exact ⟨coords q,x,y⟩
  intro h o t b
  obtain ⟨q,x,y⟩ := h (chart o) (opens.mp t) b
  exact ⟨fromPair q,y,x⟩

variable {A : Type} {U : A → Set Plane} {i j : A} {p q : Point}

def table (U : A → Set Plane) : Map := fun x y => ∃ i, coords x ∈ U i ∧ coords y ∈ U i

variable (d : ∀ i j, (U i ∩ U j).Nonempty → i = j)
include d

theorem section_at (h : coords p ∈ U i) : chart (table U p) = U i := by
  ext z
  exact ⟨fun ⟨j,x,y⟩ => (d j i ⟨coords p,x,h⟩) ▸ (show z ∈ U j from y),
    fun t => ⟨i,h,t⟩⟩

theorem simple [Fintype A] (pt : A → Point) (r : ∀ i, coords (pt i) ∈ U i)
    (a : ∀ i, IsOpen (U i)) (b : ∀ i, IsPreconnected (U i)) : FiniteSimpleMap (table U) := by
  have u (x : Point) : chart (table U x) = ∅ ∨ ∃ i, chart (table U x) = U i := by
    by_cases h : ∃ i, coords x ∈ U i
    · obtain ⟨i,t⟩ := h
      exact Or.inr ⟨i,section_at d t⟩
    exact Or.inl (Set.eq_empty_of_forall_notMem (fun y ⟨i,t,_⟩ => h ⟨i,t⟩))
  refine ⟨⟨⟨?_,?_⟩,?_,?_⟩,?_⟩
  · rintro x y ⟨i,t,g⟩;exact ⟨i,g,t⟩
  · rintro x y ⟨i,t,g⟩ z ⟨j,f,l⟩
    exact ⟨i,t,(d j i ⟨coords y,f,g⟩) ▸ l⟩
  · intro x
    rw [opens]
    rcases u x with e|⟨i,e⟩
    · rw [e];exact isOpen_empty
    rw [e];exact a i
  · intro x
    apply link
    rcases u x with e|⟨i,e⟩
    · rw [e];exact isPreconnected_empty
    rw [e];exact b i
  let f := Fintype.equivFin A
  refine ⟨Fintype.card A, fun n => if h : n < Fintype.card A then pt (f.symm ⟨n,h⟩)
    else fromPair 0,?_⟩
  rintro z ⟨i,k,_⟩
  refine ⟨(f i).val,(f i).isLt,i,?_,k⟩
  simp [r]

theorem side (g : coords p ∈ U i) (s : coords q ∈ U j) (l : i ≠ j)
    {x : Plane} (t : x ∈ _root_.closure (U i)) (z : x ∈ _root_.closure (U j))
    (w : ∀ k, x ∈ _root_.closure (U k) → k = i ∨ k = j) : Adjacent (table U) p q := by
  have b : FourColor.RealPlane.closure (table U p) (fromPair x) := by
    rw [contact,section_at d g];exact t
  have c : FourColor.RealPlane.closure (table U q) (fromPair x) := by
    rw [contact,section_at d s];exact z
  refine ⟨?_,fromPair x,⟨fun n => if n = 0 then p else q,?_⟩,b,c⟩
  · rintro ⟨k,r,u⟩
    exact l ((d i k ⟨_,g,r⟩).trans (d k j ⟨_,u,s⟩))
  rintro y ⟨⟨k,u,_⟩,e⟩
  rw [contact,section_at d u] at e
  rcases w k e with rfl|rfl
  · exact ⟨0,by decide,⟨k,g,u⟩,b⟩
  · exact ⟨1,by decide,⟨k,s,u⟩,c⟩

omit d in
/-- 上游的地图以平面点之间的部分等价关系表示。抽出至多四个代表点的编号作颜色。 -/
theorem transport (four : ∀ m : Map, FiniteSimpleMap m → ColorableWith 4 m) : Plane4 := by
  intro B _ V ne o c ds
  choose a e using ne
  let pt := fromPair ∘ a
  have t (i : B) : coords (pt i) ∈ V i := e i
  obtain ⟨k,s,f,l⟩ := four _ (simple ds pt t o c)
  choose u n m using fun i => l (pt i) (s.coloring_consistent _ _ ⟨i,t i,t i⟩)
  refine ⟨fun i => ⟨u i,n i⟩,?_⟩
  rintro i j b ⟨x,y,z,h⟩ q
  have v : u i = u j := congrArg Fin.val q
  exact s.coloring_adjacent (side ds (t i) (t j) b y z h)
    (s.map_trans (s.map_sym (m i)) _ (by rw [v];exact m j))

end
end EpsNets3D.Transversals.Records.Atlas.Port
