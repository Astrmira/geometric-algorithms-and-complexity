module

public import EpsNetsAnalysis.NoiseGeometry

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


/-- 将椭圆方程乘以水平半轴的平方后，纵坐标平方的系数。 -/
def metric (E : Oval) := (E.a/E.b)^2

theorem metric_form (E : Oval) (p : Plane) :
    E.contains p ↔
      p.1^2 + metric E*p.2^2 < 2*E.cx*p.1 + 2*metric E*E.cy*p.2 +
        (E.a^2-E.cx^2-metric E*E.cy^2) := by
  have e : E.contains p ↔ (p.1-E.cx)^2 + metric E*(p.2-E.cy)^2 < E.a^2 := by
    have a := E.a_pos
    have b := E.b_pos
    simp only [SemiAxisEllipse2.contains,metric,← sq]
    field_simp
  rw [e]
  constructor <;> intro h <;> linarith only [h]

theorem actual_grid (d : ℕ) :
    Realizes d (cells d) ∅ (copyPoint d 0) (copyTest d 0) :=
  fun _ hq _ hr _ => (copy_iff hr hq).symm

def MetricBucket (d : ℕ) (S : Finset Cell) :=
  ∃ (s : ℝ) (x : Label → Plane) (F : Cell → Oval),
    0 < s ∧ Realizes d S ∅ x F ∧ ∀ q ∈ S, s ≤ metric (F q) ∧ metric (F q) ≤ 2*s

theorem MetricBucket.one {d : ℕ} {S : Finset Cell} (h : MetricBucket d S) : OneBucket d S ∅ := by
  obtain ⟨s,x,F,hs,r,b⟩ := h
  refine ⟨Real.sqrt s,x,F,Real.sqrt_pos.mpr hs,r,?_⟩
  intro q hq
  have p := div_pos (F q).a_pos (F q).b_pos
  have t := Real.sq_sqrt hs.le
  obtain ⟨l,u⟩ := b q hq
  unfold metric at l u
  rw [← le_div_iff₀ (F q).b_pos,← div_le_iff₀ (F q).b_pos]
  exact ⟨le_of_sq_le_sq (t.le.trans l) p.le,le_of_sq_le_sq
    (by nlinarith only [t,u,hs]) (by positivity)⟩

theorem Many.metric_spread {L d r : ℕ} (h : Many L) (depth : L*(r+1) ≤ d)
    {x : Label → Plane} {F : Cell → Oval} (geo : Realizes d (cells d) ∅ x F) :
    ∃ u ∈ cells d, ∃ v ∈ cells d, (2:ℝ)^(2^(r+1))*metric (F u) < metric (F v) := by
  obtain ⟨u,hu,v,hv,e⟩ := h.spread depth geo
  refine ⟨u,hu,v,hv,?_⟩
  have p := div_pos (F u).a_pos (F u).b_pos
  unfold metric
  rw [pow_succ (2:ℕ) r,pow_mul,← mul_pow]
  exact pow_lt_pow_left₀ e (by positivity) (by decide)

theorem Many.metric_count {L d : ℕ} (h : Many L) (hl : 1 ≤ L) (hd : L ≤ d)
    {ι : Type} (J : Finset ι) (T : ι → Finset Cell)
    (cov : ∀ q ∈ cells d, ∃ j ∈ J, q ∈ T j)
    (rep : ∀ j ∈ J, MetricBucket d (T j)) : 2^(d/L-1) < J.card := by
  have p : 1 ≤ d/L := (Nat.le_div_iff_mul_le hl).mpr (by simpa using hd)
  have u : L*(d/L-1+1) ≤ d := by rw [Nat.sub_add_cancel p]; exact Nat.mul_div_le _ _
  exact h u J T cov (fun j hj => (rep j hj).one)

/-- 对同一个绝对常数 L，每一深度均有真实实现，所有实现的度量跨度均受限。 -/
theorem metric_rigidity : ∃ L : ℕ, 1 ≤ L ∧ Many L ∧
    ∀ d ≥ L, (∃ x F, Realizes d (cells d) ∅ x F) ∧
      ∀ x F, Realizes d (cells d) ∅ x F →
        ∃ u ∈ cells d, ∃ v ∈ cells d, (2:ℝ)^(2^(d/L))*metric (F u) < metric (F v) := by
  obtain ⟨L,hl,h⟩ := many_buckets
  refine ⟨L,hl,h,?_⟩
  intro d hd
  refine ⟨⟨_,_,actual_grid d⟩,?_⟩
  intro x F geo
  have p : 1 ≤ d/L := (Nat.le_div_iff_mul_le hl).mpr (by simpa using hd)
  have u : L*(d/L-1+1) ≤ d := by rw [Nat.sub_add_cancel p]; exact Nat.mul_div_le _ _
  have e := h.metric_spread u geo
  rwa [Nat.sub_add_cancel p] at e

end
end EpsNets3D.DenseGrid
