module

public import EpsNetsAnalysis.TwoB.GridCertificate

@[expose] public section

namespace EpsNets3D.TwoB.Integral
noncomputable section
open scoped Classical
open Finset

open Upper

variable {l h ε : ℝ} {E : Frame} {X : Finset Vertex}

def realPt (p : Vertex) : Pt := (p.1,p.2)

theorem realPt_inj : Function.Injective realPt := by
  intro p q e
  simpa [realPt,Prod.ext_iff] using e

def Valid.ellipse (g : Valid l h E) : Window l h :=
  ⟨⟨E.x,E.y,E.a,E.b,by exact_mod_cast g.1,by exact_mod_cast g.2.1⟩,
    g.2.2.1.le,g.2.2.2.le⟩

theorem Valid.identity (g : Valid l h E) (p : Vertex) :
    (radialSq g.ellipse.val (realPt p) - 1)*(E.a:ℝ)^2*(E.b:ℝ)^2 = (sign E p:ℝ) := by
  have u : 0 < (E.a:ℝ) := by exact_mod_cast g.1
  have v : 0 < (E.b:ℝ) := by exact_mod_cast g.2.1
  simp only [radialSq,Valid.ellipse,realPt,sign,Int.cast_sub,Int.cast_add,Int.cast_mul,Int.cast_pow]
  field_simp

theorem Valid.true_iff (g : Valid l h E) (p : Vertex) :
    bucketQuery l h g.ellipse (realPt p) ↔ sign E p < 0 := by
  have u : 0 < (E.a:ℝ) := by exact_mod_cast g.1
  have v : 0 < (E.b:ℝ) := by exact_mod_cast g.2.1
  unfold bucketQuery
  have neg {a b : ℝ} (p : 0 < b) : a*b < 0 ↔ a < 0 :=
    ⟨fun t => neg_of_mul_neg_left t p.le,fun t => mul_neg_of_neg_of_pos t p⟩
  rw [← radial_lt,← sub_neg,← neg (pow_pos u 2),← neg (pow_pos v 2),g.identity]
  norm_cast

theorem Valid.load_eq (g : Valid l h E) (X : Finset Vertex) :
    ((X.image realPt).filter (bucketQuery l h g.ellipse)).card = load X E := by
  rw [filter_image,card_image_of_injective _ realPt_inj]
  unfold load
  exact congrArg card (filter_congr fun v _ => g.true_iff v)

/-- 将实数的全族上界拉回整数输入。这里无须假设点与边界错开。 -/
theorem integer_fits (hl : 0 < l) (hh : l < h) (ep : 0 < ε) (eu : ε < 1)
    (n : X.Nonempty) :
    ∃ T ⊆ X, T.card ≤ worst (bucketQuery l h) ε ∧
      ∀ E, Valid l h E → reaches ε X.card (load X E) → ∃ p ∈ T, sign E p < 0 := by
  obtain ⟨_,_,z⟩ := exact_order hl hh.le
  obtain ⟨_,fit,_⟩ := z ε ep eu
  obtain ⟨N,m,b⟩ := fit _ (n.image realPt)
  obtain ⟨T,t,v,a⟩ := pull_set realPt_inj.injOn m.1
  refine ⟨T,t,a.le.trans b,?_⟩
  intro E g y
  obtain ⟨p,q,w⟩ := m.2 g.ellipse (by rw [card_image_of_injective _ realPt_inj,g.load_eq]; exact y)
  rw [← v] at q
  obtain ⟨x,hx,rfl⟩ := mem_image.mp q
  exact ⟨x,hx,(g.true_iff x).mp w⟩

/-- 有限整数表可以精确达到实数问题的最坏值，同时允许开闭两种判定。 -/
theorem integer_exact (hl : 0 < l) (hh : l < h) (ep : 0 < ε) (eu : ε < 1) :
    ∃ X D, Certificate l h X D (reaches ε) (fun k => k < worst (bucketQuery l h) ε) ∧
      ∃ N ⊆ X, N.card = worst (bucketQuery l h) ε ∧ ∀ E ∈ D, ∃ v ∈ N, sign E v < 0 := by
  obtain ⟨X,D,c⟩ := integer_max_witness hl hh ep eu
  obtain ⟨T,t,b,m⟩ := integer_fits hl hh ep eu c.pos
  have a (E) (e : E ∈ D) := m E (c.good E e) (c.mass E e)
  refine ⟨X,D,c,T,t,b.antisymm ?_,a⟩
  by_contra! u
  obtain ⟨E,e,o⟩ := c.miss T t u
  obtain ⟨v,g,w⟩ := a E e
  exact w.not_ge (o v g).le

end
end EpsNets3D.TwoB.Integral
