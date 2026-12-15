module

public import EpsNetsAnalysis.Transversals.Stability.Balls
public import EpsNetsAnalysis.Transversals.Stability.Continuation

@[expose] public section

namespace EpsNets3D.Transversals.Stability
noncomputable section
open scoped Classical
open Finset Nav Filter Topology

variable {I : Type} {d : ℕ} {v : I → Space d} {S : Finset I}


variable {X : Type} [TopologicalSpace X] [CompactSpace X] [T2Space X] [PreconnectedSpace X]
  {p : X → I → Space d}

omit [CompactSpace X] [T2Space X] [PreconnectedSpace X] in
theorem rows_ct (c : ∀ i, Continuous (fun x => p x i)) (j : Option I) :
    Continuous (fun z : X × Coeff d => lifted (p z.1) j z.2) := by
  cases j with
  | none => exact continuous_snd.snd.snd
  | some i =>
    change Continuous (fun z : X × Coeff d => 2*inner ℝ (p z.1 i) z.2.1 +
      z.2.2.1 - z.2.2.2 * ‖p z.1 i‖^2)
    have l : Continuous (fun z : X × Coeff d => p z.1 i) := (c i).comp continuous_fst
    fun_prop

variable [Fintype I]

theorem empty (v : I → Space d) (h : 0 < d) : OpenTrace v ∅ := by
  let : Nonempty (Fin d) := ⟨⟨0,h⟩⟩
  obtain ⟨c,g⟩ := Infinite.exists_notMem_finset (univ.image v)
  by_cases e : Nonempty I
  · obtain ⟨i,_,r⟩ := exists_min_image univ (fun i => dist (v i) c) univ_nonempty
    have z : v i ≠ c := fun a => g (mem_image.mpr ⟨i,mem_univ _,a⟩)
    exact ⟨c,_,dist_pos.mpr z,fun j => iff_of_false (notMem_empty _) (r j (mem_univ _)).not_gt⟩
  exact ⟨c,1,zero_lt_one,fun j => False.elim (e ⟨j⟩)⟩

/-- 任意连续运动上若增广行始终处于一般位置，全部开球迹保持不变。 -/
theorem traces (h : 0 < d) (g : ∀ x, Free (lifted (p x)))
    (c : ∀ i, Continuous (fun x => p x i)) (a b : X) (S : Finset I) :
    OpenTrace (p a) S ↔ OpenTrace (p b) S := by
  by_cases m : S.Nonempty
  · rw [show OpenTrace (p a) S ↔ Pattern (lifted (p a)) (sign S) from ⟨realize m,decode m⟩,
      show OpenTrace (p b) S ↔ Pattern (lifted (p b)) (sign S) from ⟨realize m,decode m⟩]
    exact continuation (sign_ne S) g (rows_ct c) a b
  rw [not_nonempty_iff_eq_empty.mp m]
  exact iff_of_true (empty _ h) (empty _ h)

theorem minor {J : Type} (v : I → Space d) (u : J ↪ I) (T : Finset J) :
    OpenTrace (v ∘ u) T ↔ ∃ S, OpenTrace v S ∧ ∀ j, j ∈ T ↔ u j ∈ S := by
  constructor
  · rintro ⟨c,r,h,t⟩
    exact ⟨univ.filter fun i => dist (v i) c < r,⟨c,r,h,by simp⟩,fun j => by simpa using t j⟩
  rintro ⟨S,⟨c,r,h,t⟩,l⟩
  exact ⟨c,r,h,fun j => (l j).trans (t _)⟩

theorem restriction {J : Type} (h : 0 < d) (g : ∀ x, Free (lifted (p x)))
    (c : ∀ i, Continuous (fun x => p x i)) (a b : X) (u : J ↪ I) (T : Finset J) :
    OpenTrace (p a ∘ u) T ↔ OpenTrace (p b ∘ u) T := by
  rw [minor,minor]
  simp_rw [traces h g c a b]

end
end EpsNets3D.Transversals.Stability
