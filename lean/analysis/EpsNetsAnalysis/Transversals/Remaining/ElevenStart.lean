module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenPick
public import EpsNetsAnalysis.Transversals.Remaining.ElevenNext
public import EpsNetsAnalysis.Transversals.Remaining.ElevenReach

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {a b : I} {s : ℝ}
  {r f f' : ℕ → I} {m n i j : ℕ}

def Start (v : I → Space 4) (f : ℕ → I) (s : ℝ) (m : ℕ) :=
  Wheel v (f 0) (f 1) s (fun i => f (i+2)) m

theorem Wheel.start (w : Wheel v a b s r m) : Start v (pairStart a b r) s m := by
  exact w

theorem Start.agree (w : Start v f s m)
    (e : ∀ i, i < m+2 → f i = f' i) : Start v f' s m := by
  unfold Start at w ⊢
  rw [← e 0 (by omega),← e 1 (by omega)]
  refine ⟨w.ab,w.edge,w.size,w.lower,w.upper,w.maximal,w.nz,?_,?_,?_⟩
  · intro i hi
    rw [← e _ (by omega)]
    exact w.inside i hi
  · intro i j ij hj
    rw [← e _ (by omega),← e _ (by omega)]
    exact w.distinct i j ij hj
  intro i j k ij jk hk
  rw [← e _ (by omega),← e _ (by omega),← e _ (by omega)]
  exact w.orient i j k ij jk hk

theorem Start.inj (w : Start v f s m) : OneTo f (m+2) := by
  unfold Start at w
  intro i j hi hj e
  rcases i with _|(_|i) <;> rcases j with _|(_|j)
  · rfl
  · exact (w.ab e).elim
  · exact ((rim_out (w.inside j (by omega))).1 e.symm).elim
  · exact (w.ab e.symm).elim
  · rfl
  · exact ((rim_out (w.inside j (by omega))).2 e.symm).elim
  · exact ((rim_out (w.inside i (by omega))).1 e).elim
  · exact ((rim_out (w.inside i (by omega))).2 e).elim
  have l : i = j := w.inj (by omega) (by omega) e
  omega

theorem Start.first (w : Start v f s m) (g : Hull v) (h : m+2 ≤ n) :
    ∃ S ⊆ named f n, S.card = 4 ∧ Face v S := by
  unfold Start at w
  have p := w.lower
  refine ⟨{f 0,f 1,f 2,f 3},?_,rim_triple w.ab (w.inside 0 (by omega))
    (w.inside 1 (by omega)) (w.distinct 0 1 (by decide) (by omega)),
    w.facet g (i:=0) (j:=1) (by omega) (by omega) (Or.inl rfl)⟩
  have inside (i) (hi : i < n) : f i ∈ named f n :=
    mem_image_of_mem f (mem_range.mpr hi)
  exact insert_subset (inside 0 (by omega)) (insert_subset (inside 1 (by omega))
    (insert_subset (inside 2 (by omega)) (singleton_subset_iff.mpr (inside 3 (by omega)))))

end
end EpsNets3D.Transversals.Eleven
