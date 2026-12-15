module

public import EpsNetsAnalysis.Transversals.Addresses.Limit
public import Mathlib.Analysis.Normed.Lp.MeasurableSpace
public import Mathlib.MeasureTheory.Constructions.Polish.Basic
public import Mathlib.MeasureTheory.Measure.Real
public import Mathlib.MeasureTheory.Measure.Typeclasses.NoAtoms

@[expose] public section

namespace EpsNets3D.Transversals.DigitalLaw
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Addresses LocalBall MeasureTheory
open scoped ENNReal
variable {N z k l : ℕ} {p : ℝ}

variable {μ : Measure Bits}

def extendsByZero (w : Fin k → Fin 2) : Bits :=
  fun i => if v : i < k then w ⟨i,v⟩ else 0

theorem local_measurable {Y : Type} [MeasurableSpace Y] (f : Bits → Y)
    (h : ∀ x y, Agree x y k → f x = f y) : Measurable f := by
  let r := fun (x : Bits) (i : Fin k) => x i.val
  have a : Measurable r := Measurable.of_eval fun i => measurable_pi_apply i.val
  have v : f = (f ∘ extendsByZero (k:=k)) ∘ r := by
    funext x
    apply h
    intro i e
    simp [extendsByZero,e,r]
  rw [v]
  exact (measurable_of_finite _).comp a

theorem walk_measurable (n : ℕ) : Measurable (fun x => (walk x n).p) := by
  apply local_measurable (k:=univ.sup (fun t => offset t n))
  intro x y u
  rw [walk_eq (u.mono (show offset (tree x) n ≤ _ from le_sup (f:=fun t => offset t n)
    (mem_univ (tree x))))]

theorem point_measurable : Measurable point := by
  apply measurable_of_tendsto_metrizable walk_measurable
  exact tendsto_pi_nhds.mpr point_limit

theorem point_embedding : MeasurableEmbedding point :=
  point_measurable.measurableEmbedding point_inj

def toSamples (x : ℕ → Bits) (i : ℕ) := point (x i)

theorem samples_embedding : MeasurableEmbedding toSamples := by
  have v : Measurable toSamples :=
    Measurable.of_eval (fun i => point_measurable.comp (measurable_pi_apply i))
  exact v.measurableEmbedding (fun _ _ h => funext fun i => point_inj (congrFun h i))

theorem lo_measurable (k : ℕ) : Measurable (fun x => lo x k) :=
  local_measurable (k:=k) _ (fun _ _ h => lo_eq.mpr h)

theorem block_measurable (L : Resolution) (b : Tree × L.Group × L.Label) :
    MeasurableSet {x | L.block x = b} := by
  obtain ⟨i,h⟩ := L.cylinder b
  simp_rw [h]
  exact lo_measurable L.len (measurableSet_singleton i)

/-- 每段有限地址的分布完全均匀。 -/
def Fair (μ : Measure Bits) := ∀ k (i : Fin (2^k)), μ.real {x | lo x k = i} = dy k

theorem Fair.block (h : Fair μ) (L : Resolution) (b : Tree × L.Group × L.Label) :
    μ.real {x | L.block x = b} = dy L.len := by
  obtain ⟨i,u⟩ := L.cylinder b
  simp_rw [u]
  exact h _ _

theorem dy_limit : Tendsto dy atTop (𝓝 0) := by
  unfold dy
  simpa only [one_div,inv_pow] using
    tendsto_pow_atTop_nhds_zero_of_lt_one (by norm_num : (0:ℝ)≤1/2) (by norm_num)

theorem Fair.atomless [IsProbabilityMeasure μ] (h : Fair μ) : NoAtoms μ := by
  apply NoAtoms.mk'
  intro s _ hs
  have a : 0 < μ.real s := ENNReal.toReal_pos hs.ne' (measure_ne_top _ _)
  obtain ⟨n,v⟩ := (dy_limit.eventually (gt_mem_nhds a)).exists
  let f := fun i : Fin (2^n) => s ∩ {x | lo x n = i}
  have u : ∃ i, 0 < μ (f i) := by
    by_contra! e
    have w : μ (⋃ i, f i) = 0 := measure_iUnion_null fun i => nonpos_iff_eq_zero.mp (e i)
    have l : s ⊆ ⋃ i, f i := fun x r => Set.mem_iUnion.mpr ⟨lo x n,r,rfl⟩
    exact (not_lt.mpr ((measure_mono l).trans w.le)) hs
  obtain ⟨i,r⟩ := u
  refine ⟨f i,Set.inter_subset_left,r,?_⟩
  by_contra! e
  have x : μ.real s ≤ μ.real (f i) := ENNReal.toReal_mono (measure_ne_top _ _) e
  exact (not_le.mpr v) (x.trans ((measureReal_mono Set.inter_subset_right).trans (h n i).le))

theorem Fair.atomless_map [IsProbabilityMeasure μ] (h : Fair μ) :
    NoAtoms (μ.map point) := by
  apply NoAtoms.mk'
  intro s hs u
  rw [point_embedding.map_apply] at u ⊢
  obtain ⟨t,l,_,r,b⟩ := (noAtoms_iff_forall_exists.mp h.atomless)
    (point ⁻¹' s) (point_measurable hs) u
  refine ⟨point '' t,Set.image_subset_iff.mpr l,?_⟩
  rw [point_embedding.map_apply,Set.preimage_image_eq _ point_inj]
  exact ⟨r,b⟩

end
end EpsNets3D.Transversals.DigitalLaw
