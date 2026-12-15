module

public import EpsNetsAnalysis.Transversals.Variance.Helly
public import EpsNetsAnalysis.Transversals.Variance.Separation

@[expose] public section

namespace EpsNets3D.Transversals.Variance
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {P C : Finset H} {v c : H} {r : ℝ}

variable {I : Type} {S T : Finset I} {f : I → H}

omit [NormedAddCommGroup H] [InnerProductSpace ℝ H] in
theorem representatives (e : C ⊆ S.image f) :
    ∃ T ⊆ S, T.image f = C ∧ T.card ≤ C.card := by
  have h : ∀ x : C, ∃ y ∈ S, f y = (x : H) := fun x => mem_image.mp (e x.property)
  choose g a b using h
  refine ⟨C.attach.image g, ?_, ?_, card_image_le.trans_eq card_attach⟩
  · intro y hy
    obtain ⟨x,_,rfl⟩ := mem_image.mp hy
    exact a x
  · ext x
    rw [image_image]
    constructor
    · intro u
      obtain ⟨y,_,rfl⟩ := mem_image.mp u
      rw [Function.comp_apply,b]
      exact y.property
    · intro u
      exact mem_image.mpr ⟨⟨x,u⟩,mem_attach _ _,b ⟨x,u⟩⟩

omit [InnerProductSpace ℝ H] in
theorem Splits.restrict {A B : Finset H} (h : Splits P C) (a : A ⊆ P) (b : B ⊆ C) :
    Splits A B := by
  obtain ⟨c,r,g,k⟩ := h
  exact ⟨c,r,fun x u => g x (a u),fun y u => k y (b u)⟩

theorem marker_mass {w z : H → ℝ} (a : Mass P w) (b : Mass C z)
    (e : mean P w = mean C z) (s : energy C z ≤ energy P w)
    (h : Splits (P.erase v) C) : 0 < w v ∧ v ∈ P := by
  have m : v ∈ P := by
    by_contra hv
    rw [erase_eq_of_notMem hv] at h
    exact (obstruction_iff.mpr ⟨w,z,a,b,e,s⟩).reject h
  refine ⟨?_,m⟩
  by_contra! k
  have l := le_antisymm k (a.1 v m)
  have a' : Mass (P.erase v) w := by
    refine ⟨fun x u => a.1 x (mem_of_mem_erase u),?_⟩
    simpa [l,a.2] using add_sum_erase P w m
  have e' : mean (P.erase v) w = mean C z := by
    rw [← e,mean,mean]
    simpa [l] using add_sum_erase P (fun x => w x • x) m
  have s' : energy C z ≤ energy (P.erase v) w := by
    have r : energy (P.erase v) w = energy P w := by
      have j : w v * ‖v‖^2 + energy (P.erase v) w = energy P w :=
        add_sum_erase P (fun x => w x * ‖x‖^2) m
      rwa [l,zero_mul,zero_add] at j
    exact s.trans_eq r.symm
  exact (obstruction_iff.mpr ⟨w,z,a',b,e',s'⟩).reject h

variable [FiniteDimensional ℝ H]

theorem small_obstruction (h : ¬ Splits P (S.image f)) :
    ∃ T ⊆ S, ∃ A ⊆ P, A.card + T.card ≤ Module.finrank ℝ H + 2 ∧
      T.card ≤ Module.finrank ℝ H + 1 ∧ Obstruction A (T.image f) := by
  obtain ⟨A,a,B,b,n,u⟩ := small_failure h
  obtain ⟨T,t,rfl,k⟩ := representatives b
  have hp : A.Nonempty := by
    by_contra! v
    refine u ⟨0,-1,by simp [v],fun y _ => ?_⟩
    linarith [sq_nonneg ‖y-(0:H)‖]
  have e := card_pos.mpr hp
  exact ⟨T,t,A,a,by omega,by omega,Classical.byContradiction fun q => u (separate hp q)⟩

-- 对竞争标签计数，故多个标签在同一空间点处也不丢失预算。
def Edge (P : Finset H) (f : I → H) (T : Finset I) : Prop :=
  T.card ≤ Module.finrank ℝ H + 1 ∧ ∃ A ⊆ P,
    A.card + T.card ≤ Module.finrank ℝ H + 2 ∧ Obstruction A (T.image f)

theorem edge_iff : (¬ Splits P (S.image f)) ↔ ∃ T ⊆ S, Edge P f T := by
  constructor
  · intro h
    obtain ⟨T,t,A,a,n,k,u⟩ := small_obstruction h
    exact ⟨T,t,k,A,a,n,u⟩
  · rintro ⟨T,t,_,A,a,_,u⟩ h
    exact u.reject (h.restrict a (image_subset_image t))

end
end EpsNets3D.Transversals.Variance
