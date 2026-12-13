module

public import EpsNetsAnalysis.TwoB.ChartOpen
public import EpsNetsAnalysis.TwoB.LayerBound

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset


open SampleBound

variable {X V P : Type} [Fintype P] [Fintype V] {ε : ℝ}

def tableRows (q : P → Pt) (E : V → Ell) (c : V → Bool) (i : V) (x : P) :=
  hit (c i) (E i) (q x)

theorem ellipse_growth :
    Growth (fun E : Ell => fun p => radialSq E p < 1) 8 := by
  suffices LinearTest (fun E : Ell => fun p => radialSq E p < 1) 5 from
    this.growth 3 (by decide)
  refine ⟨fun p => ![p.1,p.2,p.1^2,p.2^2,1],?_⟩
  intro E
  let a := 1/E.a^2
  let b := 1/E.b^2
  refine ⟨functional5 (2*a*E.cx) (2*b*E.cy) (-a) (-b) (1-a*E.cx^2-b*E.cy^2),?_⟩
  intro p
  have e : radialSq E p = (p.1-E.cx)^2*a+(p.2-E.cy)^2*b := by
    simp only [radialSq,div_pow,a,b]
    ring
  simp only [e]
  simp [functional5]
  constructor <;> intro <;> linarith

omit [Fintype V] in
theorem table_growth (q : P → Pt) (E : V → Ell) (c : V → Bool) (n : ∀ i, Normal (E i)) :
    Growth (tableRows q E c) 8 := by
  choose F _ m using fun i => strict_ellipse q (n i) (c i)
  have eq : tableRows q E c = liftRows q (fun i p => radialSq (F i) p < 1) := by
    funext i x
    exact propext ⟨(m i x).1,fun u => by_contra fun v => ((m i x).2 v).not_ge u.le⟩
  rw [eq]
  exact growth_copies (ellipse_growth.restrict F) q

omit [Fintype P] in
theorem table_decomposition (q : P → Pt) (E : V → Ell) (c : V → Bool) (n : ∀ i, Normal (E i))
    (I : Finset V) :
    Decomposition (tableRows q E c) I (crowdΓ paletteSize) (crowdA paletteSize) := by
  intro X _ p J _ t b
  obtain ⟨F,u,m⟩ := strict_model (q ∘ p) E c n J
  obtain ⟨g,z,B,h⟩ := m.layer b
  exact ⟨Tile,g,z,B,h⟩

def absolute := netCost (crowdΓ paletteSize) (crowdA paletteSize)

theorem table_epsilon (q : P → Pt) (E : V → Ell) (c : V → Bool) (n : ∀ i, Normal (E i))
    (ne : 0 < Fintype.card P) (ep : 0 < ε)
    (mass : ∀ i, ε * Fintype.card P ≤ (col (tableRows q E c) i).card) :
    ∃ N, Covers (tableRows q E c) univ N ∧ ε*N.card ≤ (absolute:ℝ)*invAck (1/ε) := by
  exact (table_decomposition q E c n univ).epsilon (table_growth q E c n)
    (crowd_wide _) (crowd_pos _) id ne ep (fun i _ => mass i)

def onRows (q : P → Pt) (E : Ell) (c : Bool) :=
  univ.filter (fun x => hit c E (q x))

@[simp] theorem mem_onRows {q : P → Pt} {E : Ell} {c : Bool} {x : P} :
    x ∈ onRows q E c ↔ hit c E (q x) := by simp [onRows]

def CoversRows (q : P → Pt) (ε : ℝ) (N : Finset P) (E : Ell) :=
  ∀ c, ε*Fintype.card P ≤ (onRows q E c).card → ∃ x ∈ N, hit c E (q x)

/-- 即使查询族无限，每个被要求命中的非空迹只选一次代表。 -/
theorem all_queries (q : P → Pt) (ε cost : ℝ) (Q : Ell → Prop)
    (table : ∀ (V : Type) [Fintype V] (E : V → Ell) (c : V → Bool), (∀ i, Q (E i)) →
      (∀ i, ε * Fintype.card P ≤ (col (tableRows q E c) i).card) →
      ∃ N, Covers (tableRows q E c) univ N ∧ ε*N.card ≤ cost) :
    ∃ N : Finset P, (∀ E, Q E → CoversRows q ε N E) ∧ ε*N.card ≤ cost := by
  let T := univ.filter (fun S : Finset P => ε*Fintype.card P ≤ (S.card:ℝ) ∧
    ∃ E c, Q E ∧ onRows q E c = S)
  have info (i : ↥T) : ε*Fintype.card P ≤ (i.val.card:ℝ) ∧
      ∃ E c, Q E ∧ onRows q E c = i.val := (mem_filter.mp i.property).2
  choose E c n h using fun i => (info i).2
  have u (i : ↥T) : ε * Fintype.card P ≤ (col (tableRows q E c) i).card := by
    change ε * Fintype.card P ≤ ((onRows q (E i) (c i)).card:ℝ)
    rw [h i]
    exact (info i).1
  obtain ⟨N,b,v⟩ := table ↥T E c n u
  refine ⟨N,?_,v⟩
  intro F a f w
  let i : ↥T := ⟨onRows q F f,mem_filter.mpr ⟨mem_univ _,w,F,f,a,rfl⟩⟩
  obtain ⟨x,hx,r⟩ := b i (mem_univ _)
  have m : x ∈ onRows q (E i) (c i) := mem_onRows.mpr r
  rw [h i] at m
  exact ⟨x,hx,mem_onRows.mp m⟩
theorem normal_net (q : P → Pt) (ne : 0 < Fintype.card P) (ep : 0 < ε) :
    ∃ N : Finset P, (∀ E, Normal E → CoversRows q ε N E) ∧
      ε*N.card ≤ (absolute:ℝ)*invAck (1/ε) := by
  exact all_queries q ε _ Normal (fun _ _ E c n => table_epsilon q E c n ne ep)

end
end EpsNets3D.TwoB.Upper
