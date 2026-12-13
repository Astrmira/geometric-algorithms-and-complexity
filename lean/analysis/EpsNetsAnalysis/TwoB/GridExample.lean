module

public import EpsNetsAnalysis.TwoB.GridHard

@[expose] public section

namespace EpsNets3D.TwoB.Integral.Demo
noncomputable section
open scoped Classical
open Finset


abbrev Idx := Fin 3 × Fin 5

def rotate (g : Fin 3) (p : Vertex) : Vertex :=
  ![(p.1,p.2),(-p.2,p.1),(-p.1,-p.2)] g

def p₀ (i : Idx) : Vertex :=
  rotate i.1 (![(320,0),(312,56),(312,-56),(280,120),(280,-120)] i.2)

def c₀ (i : Idx) : Vertex :=
  rotate i.1 (![(70,0),(72,-14),(72,14),(80,-30),(80,30)] i.2)

def disk (i : Idx) : Frame := ⟨(c₀ i).1,(c₀ i).2,249,249⟩

def same (i j : Idx) := i.1 = j.1 ∧ i.2 ≠ j.2

theorem distinct : ∀ i j : Idx, p₀ i = p₀ j → i = j := by decide +kernel

theorem disks_origin : ∀ i, sign (disk i) (0,0) < 0 := by decide +kernel

set_option maxHeartbeats 1600000 in
theorem disks_compare : ∀ i j : Idx, (i.1 = j.1 ∧ i.2 ≠ j.2 → sign (disk i) (p₀ j) < 0) ∧
    (¬(i.1 = j.1 ∧ i.2 ≠ j.2) → 0 < sign (disk i) (p₀ j)) := by decide +kernel

def u (L : ℕ) : ℤ := 2*L+1
def v (L : ℕ) : ℤ := 2*L
def row (L : ℕ) (i : Idx) : Vertex := (u L * (p₀ i).1,v L * (p₀ i).2)
def col (L : ℕ) (i : Idx) : Frame :=
  ⟨u L * (c₀ i).1,v L * (c₀ i).2,u L * 249,v L * 249⟩

def points (L : ℕ) := univ.image (row L)
def ellipses (L : ℕ) := univ.image (col L)

variable {L : ℕ}

theorem factor (L : ℕ) (i : Idx) (p : Vertex) :
    sign (col L i) (u L * p.1,v L * p.2) = (u L * v L)^2 * sign (disk i) p := by
  simp only [sign,col,disk]
  ring

theorem comp (a : 0 < L) (i j : Idx) :
    Matches (same i j) (col L i) (row L j) := by
  have f : 0 < (u L*v L)^2 := by unfold u v; positivity
  simp only [Matches,row,factor]
  exact ⟨fun e => mul_neg_of_pos_of_neg f ((disks_compare i j).1 e),
    fun e => mul_pos f ((disks_compare i j).2 e)⟩

theorem inj (a : 0 < L) : Function.Injective (row L) := by
  intro i j e
  have b : 0 < u L := by unfold u; positivity
  have d : 0 < v L := by unfold v; positivity
  exact distinct i j (Prod.ext (mul_left_cancel₀ b.ne' (congrArg Prod.fst e))
    (mul_left_cancel₀ d.ne' (congrArg Prod.snd e)))

theorem nrows (a : 0 < L) : (points L).card = 15 := by
  rw [points,card_image_of_injective _ (inj a)]
  simp [Idx]

theorem fours (a : 0 < L) (i : Idx) : load (points L) (col L i) = 4 := by
  rw [load,points,filter_image,card_image_of_injective _ (inj a)]
  have e : (univ.filter fun j : Idx => sign (col L i) (row L j) < 0) =
      ({i.1} : Finset (Fin 3)) ×ˢ (univ.erase i.2) := by
    ext j
    simp only [mem_filter,mem_univ,true_and,(comp a i j).iff,same,mem_product,mem_singleton,
      mem_erase,and_true]
    exact and_congr eq_comm ne_comm
  rw [e,card_product,card_singleton,one_mul,card_erase_of_mem (mem_univ _)]
  simp

theorem omit_one (T : Finset Idx) (s : T.card < 6) :
    ∃ i : Idx, ∀ j ∈ T, ¬same i j := by
  have w : ∃ g : Fin 3, (T.filter fun j => j.1 = g).card ≤ 1 := by
    by_contra! b
    have y := sum_le_sum (s := (univ : Finset (Fin 3))) (fun g _ =>
      show 2 ≤ (T.filter fun j => j.1 = g).card from b g)
    rw [sum_const,smul_eq_mul,sum_card_fiberwise_eq_card_filter] at y
    simp only [mem_univ,filter_true,card_univ,Fintype.card_fin] at y
    omega
  obtain ⟨g,r⟩ := w
  let K := T.filter fun j => j.1 = g
  by_cases b : K.Nonempty
  · obtain ⟨i,u⟩ := b
    refine ⟨i,fun j v m => ?_⟩
    have e : j ∈ K := mem_filter.mpr ⟨v,m.1.symm.trans (mem_filter.mp u).2⟩
    exact m.2 (congrArg Prod.snd ((card_le_one.mp r) _ u _ e))
  exact ⟨(g,0),fun j v m => b ⟨j,mem_filter.mpr ⟨v,m.1.symm⟩⟩⟩

theorem lower (a : 0 < L) (N : Finset Vertex) (s : N ⊆ points L) (b : N.card < 6) :
    ∃ E ∈ ellipses L, Misses N E := by
  obtain ⟨T,_,e,c⟩ := pull_set (inj a).injOn s
  obtain ⟨i,v⟩ := omit_one T (c ▸ b)
  refine ⟨col L i,mem_image_of_mem _ (mem_univ _),fun p h => ?_⟩
  rw [← e] at h
  obtain ⟨j,u,rfl⟩ := mem_image.mp h
  exact (comp a i j).2 (v _ u)

theorem upper (a : 0 < L) :
    ∃ N ⊆ points L, N.card = 6 ∧ ∀ E ∈ ellipses L, ∃ p ∈ N, sign E p < 0 := by
  let T := (univ : Finset (Fin 3)) ×ˢ ({0,1} : Finset (Fin 5))
  refine ⟨T.image (row L),image_mono (row L) (subset_univ T),?_,?_⟩
  · rw [card_image_of_injective _ (inj a)]
    simp [T]
  · intro E e
    obtain ⟨i,_,rfl⟩ := mem_image.mp e
    by_cases b : i.2 = 0
    · exact ⟨row L (i.1,1),mem_image_of_mem _ (by simp [T]),
        (comp a i (i.1,1)).1 ⟨rfl,by simp [b]⟩⟩
    exact ⟨row L (i.1,0),mem_image_of_mem _ (by simp [T]),(comp a i (i.1,0)).1 ⟨rfl,b⟩⟩

theorem demo (a : 0 < L) :
    Hard L 1 4 (points L) (ellipses L) ∧
    (points L).card = 15 ∧
    (∀ N ⊆ points L, N.card < 6 → ∃ E ∈ ellipses L, Misses N E) ∧
    ∃ N ⊆ points L, N.card = 6 ∧ ∀ E ∈ ellipses L, ∃ p ∈ N, sign E p < 0 := by
  refine ⟨?_,nrows a,lower a,upper a⟩
  refine ⟨card_pos.mp (by rw [nrows a]; decide),
    ⟨col L (0,0),mem_image_of_mem _ (mem_univ _)⟩,?_,?_,?_,?_,
    fun N s b => lower a N s (by omega)⟩
  · intro E e
    obtain ⟨i,_,rfl⟩ := mem_image.mp e
    simp only [col,u,v]
    constructor
    · positivity
    constructor
    · omega
    · nlinarith only [show 0 < (L:ℤ) from by exact_mod_cast a]
  · intro E e
    obtain ⟨i,_,rfl⟩ := mem_image.mp e
    have x := factor L i (0,0)
    simp only [mul_zero] at x
    rw [x]
    exact mul_neg_of_pos_of_neg (by unfold u v; positivity) (disks_origin i)
  · intro E e p b
    obtain ⟨i,_,rfl⟩ := mem_image.mp e
    obtain ⟨j,_,rfl⟩ := mem_image.mp b
    exact (comp a i j).ne
  · intro E e
    obtain ⟨i,_,rfl⟩ := mem_image.mp e
    rw [fours a,nrows a]
    decide

end
end EpsNets3D.TwoB.Integral.Demo
