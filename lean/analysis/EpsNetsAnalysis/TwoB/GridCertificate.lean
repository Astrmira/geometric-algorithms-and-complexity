module

public import EpsNetsAnalysis.TwoB.GridTable

@[expose] public section

namespace EpsNets3D.TwoB.Integral
noncomputable section
open scoped Classical
open Finset

open Upper

variable {V : Type} {l h ε : ℝ} {P : Finset Pt} {f : Pt → Vertex} {q : V → Pt → Prop}
  {D : Finset Frame} {p : Vertex} {E : Frame}

def load (X : Finset Vertex) (A : Frame) := (X.filter (fun v => sign A v < 0)).card

def Misses (N : Finset Vertex) (E : Frame) := ∀ v ∈ N, 0 < sign E v

def Strict (X : Finset Vertex) (E : Frame) := ∀ v ∈ X, sign E v ≠ 0

/-- 查询集合仅含重列。所有整数数据均可用乘加、序比较与计数复核。 -/
structure Certificate (l h : ℝ) (X : Finset Vertex) (D : Finset Frame)
    (heavy : ℕ → ℕ → Prop) (small : ℕ → Prop) : Prop where
  pos : X.Nonempty
  good : ∀ E ∈ D, Valid l h E
  strict : ∀ E ∈ D, Strict X E
  mass : ∀ E ∈ D, heavy X.card (load X E)
  miss : ∀ N ⊆ X, small N.card → ∃ E ∈ D, Misses N E

theorem Matches.ne {b : Prop} (m : Matches b E p) : sign E p ≠ 0 :=
  (em b).elim (fun a => (m.1 a).ne) (fun a => (m.2 a).ne')

theorem Matches.iff {b : Prop} (m : Matches b E p) : sign E p < 0 ↔ b :=
  ⟨fun a => by_contra (fun n => a.not_ge (m.2 n).le),m.1⟩

theorem load_eq {i : V} (inj : Set.InjOn f ↑P) (m : ∀ p ∈ P, Matches (q i p) E (f p)) :
    load (P.image f) E = (P.filter (q i)).card := by
  have u : (P.image f).filter (fun p => sign E p < 0) = (P.filter (q i)).image f := by
    ext p
    constructor
    · intro h
      obtain ⟨a,b⟩ := mem_filter.mp h
      obtain ⟨x,c,rfl⟩ := mem_image.mp a
      exact mem_image.mpr ⟨x,mem_filter.mpr ⟨c,(m x c).iff.mp b⟩,rfl⟩
    · intro h
      obtain ⟨x,c,rfl⟩ := mem_image.mp h
      obtain ⟨a,b⟩ := mem_filter.mp c
      exact mem_filter.mpr ⟨mem_image_of_mem _ a,(m x a).1 b⟩
  unfold load
  rw [u,card_image_of_injOn]
  exact inj.mono (by simpa only [coe_subset] using filter_subset (q i) P)

theorem pull_set {α β : Type} [DecidableEq β] {f : α → β} {P : Finset α}
    (inj : Set.InjOn f ↑P) {N : Finset β} (a : N ⊆ P.image f) :
    ∃ T ⊆ P, T.image f = N ∧ T.card = N.card := by
  let T := P.filter (fun x => f x ∈ N)
  have b : T ⊆ P := filter_subset _ _
  have e : T.image f = N := by
    ext v
    constructor
    · intro h
      obtain ⟨x,u,rfl⟩ := mem_image.mp h
      exact (mem_filter.mp u).2
    · intro h
      obtain ⟨x,u,rfl⟩ := mem_image.mp (a h)
      exact mem_image.mpr ⟨x,mem_filter.mpr ⟨u,h⟩,rfl⟩
  exact ⟨T,b,e,by rw [← e,card_image_of_injOn (inj.mono (coe_subset.mpr b))]⟩

def Obstructs (q : V → Pt → Prop) (P : Finset Pt)
    (heavy : ℕ → ℕ → Prop) (small : ℕ → Prop) :=
  ∀ T ⊆ P, small T.card → ∃ i, heavy P.card (P.filter (q i)).card ∧ ∀ p ∈ T, ¬q i p

variable {heavy : ℕ → ℕ → Prop} {small : ℕ → Prop}

theorem Copy.certificate (w : Copy l h q (insert (0,0) P) f D) (n : P.Nonempty)
    (a : Obstructs q P heavy small) :
    ∃ R ⊆ D, Certificate l h (P.image f) R heavy small := by
  let X := P.image f
  let R := D.filter (fun E => heavy X.card (load X E))
  have s : R ⊆ D := filter_subset _ _
  have inj : Set.InjOn f ↑P := w.inj.mono (coe_subset.mpr (subset_insert _ _))
  refine ⟨R,s,n.image _,fun E e => w.good E (s e),?_,fun E e => (mem_filter.mp e).2,?_⟩
  · intro E e v u
    obtain ⟨x,hx,rfl⟩ := mem_image.mp u
    obtain ⟨i,m⟩ := w.back _ (s e)
    exact (m x (mem_insert_of_mem hx)).ne
  · intro N sub sm
    obtain ⟨T,t,e,b⟩ := pull_set inj sub
    obtain ⟨i,m,y⟩ := a T t (by rwa [b])
    obtain ⟨E,g,c⟩ := w.forward i
    have r := load_eq (q := q) (E := E) (i := i) inj
      (fun p u => c p (mem_insert_of_mem u))
    refine ⟨E,mem_filter.mpr ⟨g,?_⟩,?_⟩
    · unfold X
      rwa [card_image_of_injOn inj,r]
    · intro v hv
      rw [← e] at hv
      obtain ⟨p,hp,rfl⟩ := mem_image.mp hv
      exact (c p (mem_insert_of_mem (t hp))).2 (y _ hp)

theorem Copy.origin (w : Copy l h q (insert (0,0) P) f D)
    (m : ∀ i, q i (0,0)) (e : E ∈ D) : sign E (0,0) < 0 := by
  obtain ⟨i,c⟩ := w.back _ e
  rw [← w.zero]
  exact (c _ (mem_insert_self ..)).1 (m i)

def above (ε : ℝ) (n m : ℕ) := ε*n < (m:ℝ)
def reaches (ε : ℝ) (n m : ℕ) := ε*n ≤ (m:ℝ)
def tiny (ε : ℝ) (k : ℕ) := 1600000*ε*k ≤ (invAck (1/ε):ℝ)

theorem anchored_rep : Represents l h (inside (lo := l) (hi := h)) := by
  intro A
  exact ⟨(⟨A.val,A.property.1.le,A.property.2.1.le⟩,false),fun p => radial_lt _ _⟩

theorem window_rep : Represents l h (bucketQuery l h) := by
  intro A
  exact ⟨(A,false),fun p => radial_lt _ _⟩

theorem obstructs_strict
    (g : ∀ N, StrongNet q ε P N → ¬small N.card) :
    Obstructs q P (above ε) small := by
  intro N s b
  by_contra a
  refine g N ⟨s,?_⟩ b
  intro i h
  by_contra y
  exact a ⟨i,h,fun p hp u => y ⟨p,hp,u⟩⟩

theorem obstructs_at_least
    (g : ∀ N, StrongNetAtLeast q ε P N → ¬small N.card) :
    Obstructs q P (reaches ε) small := by
  intro N s b
  by_contra a
  refine g N ⟨s,?_⟩ b
  intro i h
  by_contra y
  exact a ⟨i,h,fun p hp u => y ⟨p,hp,u⟩⟩

/-- 原始下界可由有限个整中心、整半轴、全表无触边的真实椭圆见证。 -/
theorem integer_anchored_lower (hl : 0 < l) (hh : l < h) (ep : 0 < ε) (eu : ε < 1) :
    ∃ X D, Certificate l h X D (above ε) (tiny ε) ∧
      ∀ E ∈ D, sign E (0,0) < 0 := by
  obtain ⟨P,p,m⟩ := inverse_ackermann_lower hl hh ep eu
  obtain ⟨f,D,w⟩ := all_traces hh anchored_rep (insert (0,0) P)
  have o : Obstructs (inside (lo := l) (hi := h)) P (above ε) (tiny ε) :=
    obstructs_strict fun N u => (m N u).not_ge
  obtain ⟨R,s,c⟩ := w.certificate p o
  exact ⟨P.image f,R,c,fun _ e => w.origin (fun i => i.property.2.2) (s e)⟩

/-- 完整实数问题最坏值的每个门槛都能被一个有限整数表见证。此处不要求共内点。 -/
theorem integer_max_witness (hl : 0 < l) (hh : l < h) (ep : 0 < ε) (eu : ε < 1) :
    ∃ X D, Certificate l h X D (reaches ε) (fun k => k < worst (bucketQuery l h) ε) := by
  obtain ⟨_,_,z⟩ := exact_order hl hh.le
  obtain ⟨⟨P,N,p,_,b,v⟩,_⟩ := z ε ep eu
  obtain ⟨f,D,w⟩ := all_traces hh window_rep (insert (0,0) P)
  have o : Obstructs (bucketQuery l h) P (reaches ε) (fun k => k < worst (bucketQuery l h) ε) :=
    obstructs_at_least fun T u => (b ▸ v T u : worst (bucketQuery l h) ε ≤ T.card).not_gt
  obtain ⟨R,_,c⟩ := w.certificate p o
  exact ⟨P.image f,R,c⟩

end
end EpsNets3D.TwoB.Integral
