module

public import EpsNetsAnalysis.Transversals.Lattice.SquareRows

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open NetGraph Physical Locality

namespace Physical
variable {I J : Type} [Fintype I] [Fintype J]

/-- 用样本的端点名搬运无向边。端点顺序由各地的无向边编码重新确定。 -/
def rekey (f : J → I) (j : J × J) := key (f j.1) (f j.2)

theorem rekey_key (f : J → I) (s t : J) : rekey f (key s t) = key (f s) (f t) := by
  unfold rekey
  by_cases a : Fintype.equivFin J s < Fintype.equivFin J t
  · rw [show key s t = (s,t) from ite_eq_left a]
  · rw [show key s t = (t,s) from ite_eq_right a]
    exact swap _ _

/-- 近目标所属的点样本，允许在统一坐标系中加入外部余量。 -/
structure Window (P : I → Site) (Q : J → Site) (a : J) (f : J → I) : Prop where
  inj : Function.Injective f
  place : ∀ u, P (f u) = Q u
  full : ∀ i, within (P (f a)) (P i) 2172 → ∃ j, f j = i

variable {P : I → Site} {Q : J → Site} {a : J} {f : J → I}

theorem local150 {p q : Site} (h : sq p q ≤ 22500) : within p q 150 := by
  have b (x : ℤ) (m : x^2 ≤ 22500) : |-x| ≤ 150 := by
    rw [abs_neg,abs_le]
    constructor <;> by_contra! g
    · nlinarith [sq_nonneg (x+151)]
    · nlinarith [sq_nonneg (x-151)]
  unfold sq at h
  unfold within
  rw [← neg_sub p.1 q.1,← neg_sub p.2 q.2]
  exact ⟨b _ (by linarith [sq_nonneg (p.2-q.2)]),b _ (by linarith [sq_nonneg (p.1-q.1)])⟩

namespace Window

variable (w : Window P Q a f)
include w

omit [Fintype I] [Fintype J] in
theorem metric_eq (i j : J) : distP P (f i) (f j) = distP Q i j := by
  simp only [distP,metric,Function.comp_apply,w.place]

omit [Fintype I] [Fintype J] in
theorem lookup {i : I} (g : within (P (f a)) (P i) 900) : ∃ j, f j = i :=
  w.full i ⟨g.1.trans (by decide),g.2.trans (by decide)⟩

theorem image_row {t : J} (g : within (Q a) (Q t) 900) :
    (row (distP Q) a t).image (rekey f) = row (distP P) (f a) (f t) := by
  ext e
  constructor
  · intro h
    obtain ⟨j,m,rfl⟩ := mem_image.mp h
    obtain ⟨u,r,rfl⟩ := mem_image.mp m
    rw [rekey_key]
    refine mem_image.mpr ⟨f u,mem_filter.mpr ⟨mem_univ _,?_⟩,rfl⟩
    rw [w.metric_eq,w.metric_eq]
    exact (mem_filter.mp r).2
  intro h
  obtain ⟨u,r,rfl⟩ := mem_image.mp h
  have lt := (mem_filter.mp r).2
  have near : within (P (f a)) (P (f t)) 900 := by rw [w.place,w.place]; exact g
  obtain ⟨v,rfl⟩ := w.full _ (Locality.support near ((closer _ _ _).mpr lt))
  rw [w.metric_eq,w.metric_eq] at lt
  exact mem_image.mpr ⟨_,mem_image.mpr ⟨v,mem_filter.mpr ⟨mem_univ _,lt⟩,rfl⟩,
    rekey_key _ _ _⟩

omit [Fintype I] [Fintype J] in
/-- 样本内仍有被整图强制的边，只要两个端点均在样本内。 -/
theorem pull_close {u v : J} (h : close (distP P) (f u) (f v)) : close (distP Q) u v := by
  refine ⟨fun e => h.1 (congrArg _ e),?_⟩
  intro t m
  rw [← w.metric_eq,← w.metric_eq]
  exact h.2 _ (w.inj.ne m)

theorem pull_edge {i : J} (h : key (f a) (f i) ∈ edges (forced (distP P))) :
    key a i ∈ edges (forced (distP Q)) := by
  rw [mem_key,forced_iff] at h ⊢
  exact h.imp w.pull_close w.pull_close

omit [Fintype I] [Fintype J] in
/-- 样本内的短最近邻边也在整图中被强制。任何更近的竞争点都在 300 内。 -/
theorem push_close {u v : J} (h : close (distP Q) u v)
    (hv : within (Q a) (Q v) 150) (short : sq (Q u) (Q v) ≤ 22500) :
    close (distP P) (f u) (f v) := by
  refine ⟨w.inj.ne h.1,?_⟩
  intro i m
  by_contra! lt
  have p := (closer _ _ _).mpr lt
  rw [w.place,w.place] at p
  have b := local150 (p.le.trans short)
  have g : within (P (f a)) (P i) 2172 := by
    rw [w.place]
    simp only [within,abs_le] at b hv ⊢
    omega
  obtain ⟨t,rfl⟩ := w.full _ g
  rw [w.metric_eq,w.metric_eq] at lt
  exact lt.not_ge (h.2 _ fun e => m (congrArg _ e))

theorem push_edge {i : J} (h : key a i ∈ edges (forced (distP Q)))
    (short : sq (Q a) (Q i) ≤ 22500) :
    key (f a) (f i) ∈ edges (forced (distP P)) := by
  rw [mem_key,forced_iff] at h ⊢
  rcases h with h|h
  · exact Or.inl (w.push_close h (local150 short) short)
  · have sym : sq (Q i) (Q a) = sq (Q a) (Q i) := by unfold sq; ring
    exact Or.inr (w.push_close h (by simp [within]) (sym.le.trans short))

end Window
end Physical

end
end EpsNets3D.Transversals.Lattice
