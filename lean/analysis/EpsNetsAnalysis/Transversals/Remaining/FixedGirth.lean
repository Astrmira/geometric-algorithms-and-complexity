module

public import EpsNetsAnalysis.Transversals.Remaining.PaddedGraph
public import EpsNetsAnalysis.Transversals.Remaining.ThresholdGap
public import EpsNetsAnalysis.Transversals.Remaining.TripleSystem

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g h : ℕ} {V E : Type} [Fintype V] [Fintype E]

abbrev Vars (V E : Type) [Fintype V] (h g : ℕ) :=
  Column (PaddedV V h) (PaddedE V E h) (Fin (cellsPer g*h)) g

abbrev Checks (V E : Type) [Fintype V] (h g : ℕ) :=
  Row (PaddedE V E h) (Fin (cellsPer g*h)) g

def cubicNo (G : Cubic V E) (h : ℕ) := ∃ k, Bounded G k ∧ 95*k ≤ 94*h

-- 从给定图和门槛出发，同一个系统同时满足两个方向的承诺。
theorem fixed_girth (G : Cubic V E) (t : 4 ≤ g) (y : 0 < h) (n : Fintype.card V ≤ 4*h) :
    let m := totalPer g*h
    let w := targetPer g*h
    0 < baseline g ∧ baseline g < easyRatio g ∧ easyRatio g < hardRatio g ∧
      hardRatio g < 1 ∧ 0 < massRatio g ∧ massRatio g < 1 ∧
      0 < m ∧ Fintype.card (Vars V E h g) = m ∧ Fintype.card (Checks V E h g) = m ∧
      massRatio g * m = w ∧
      ∃ A : Tri (Vars V E h g) (Checks V E h g), Uniform A g ∧
        baseline g * m ≤ minimum A w ∧
        (Has G h → (minimum A w:ℚ) ≤ easyRatio g * m) ∧
        (cubicNo G h → hardRatio g * m ≤ minimum A w) := by
  intro m w
  have c := increase_edges n G
  have v := increase_size n
  have p : Fintype.card (Fin (cellsPer g*h)) = cellsPer g*h := Fintype.card_fin _
  obtain ⟨D⟩ := bundle_exists g c
  let P := increase G h
  obtain ⟨a,b,d,e,f,l⟩ := ratio_bounds g
  have z := normalize_bounds g h (minimum (matrix P D) w)
  refine ⟨a,b,d,e,f,l,Nat.mul_pos (total_pos g) y,number_sites g v c p,
    number_rows g c p,threshold_int g h,matrix P D,?_,
    z.1.mpr (every_word P D v c p),?_,?_⟩
  · exact prove_uniform (by omega) (long_girth P D) (complete_mass P D)
      (matrix_inj P D (by omega))
  · intro u
    exact z.2.1.mpr (good_case P D v c p (increase_yes n u))
  rintro ⟨k,hk,q⟩
  exact z.2.2.mpr (bad_case P D v c p (increase_no n hk q))

end
end EpsNets3D.Transversals.LongGap
